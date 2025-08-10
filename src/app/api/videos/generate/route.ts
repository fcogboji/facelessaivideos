import { NextRequest, NextResponse } from 'next/server'
import { currentUser } from '@clerk/nextjs/server'
import { db } from '@/lib/db'
import OpenAI from 'openai'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const user = await currentUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { prompt, title, style, voice, backgroundMusic } = await request.json()

    if (!prompt || !title) {
      return NextResponse.json({ error: 'Prompt and title are required' }, { status: 400 })
    }

    // Get or create user in database
    let dbUser = await db.user.findUnique({
      where: { clerkId: user.id }
    })

    if (!dbUser) {
      dbUser = await db.user.create({
        data: {
          clerkId: user.id,
          email: user.emailAddresses[0]?.emailAddress || '',
          firstName: user.firstName,
          lastName: user.lastName,
          imageUrl: user.imageUrl,
        }
      })
    }

    // Check if user has enough credits
    const creditsRemaining = dbUser.creditsLimit - dbUser.creditsUsed
    if (creditsRemaining < 1) {
      return NextResponse.json({ error: 'Insufficient credits' }, { status: 403 })
    }

    // Generate script using OpenAI
    const script = await generateScript(prompt, style)

    // Create video record in database
    const video = await db.video.create({
      data: {
        userId: dbUser.id,
        title,
        prompt,
        script,
        style,
        voice,
        backgroundMusic,
        status: 'generating',
      }
    })

    // Update user credits
    await db.user.update({
      where: { id: dbUser.id },
      data: {
        creditsUsed: dbUser.creditsUsed + 1
      }
    })

    // Start video generation process
    processVideoGeneration(video.id, prompt, style, script).catch(console.error)

    return NextResponse.json({
      success: true,
      videoId: video.id,
      message: 'Video generation started',
      script: script
    })

  } catch (error) {
    console.error('Error generating video:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function generateScript(prompt: string, style: string): Promise<string> {
  try {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OpenAI API key not configured')
    }

    const systemPrompt = `You are a professional video script writer specializing in creating engaging, viral content for social media platforms like TikTok, YouTube Shorts, and Instagram Reels.

Your task is to create a compelling script based on the user's prompt and style preference. The script should be:
- Engaging from the first second
- Optimized for the specified style (${style})
- Structured for short-form video (30-60 seconds)
- Include clear scene descriptions and timing
- Use conversational, engaging language
- End with a strong call-to-action

Style: ${style}
Prompt: ${prompt}

Create a script that follows this format:
[Scene 1: 0-10s] - Opening hook
[Scene 2: 10-25s] - Main content
[Scene 3: 25-45s] - Key points/engagement
[Scene 4: 45-60s] - Conclusion and CTA

Make it compelling and shareable!`

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Create a viral video script about: ${prompt}` }
      ],
      max_tokens: 500,
      temperature: 0.8,
    })

    const script = completion.choices[0]?.message?.content || ''
    
    if (!script) {
      throw new Error('Failed to generate script from OpenAI')
    }

    return script

  } catch (error) {
    console.error('Error calling OpenAI:', error)
    // Fallback to a basic script if OpenAI fails
    return `This is a script about: ${prompt}

[Scene 1: 0-10s] - Hook: "You won't believe what happened when..."
[Scene 2: 10-25s] - Main story: The fascinating details about ${prompt}
[Scene 3: 25-45s] - Key takeaway: Why this matters to you
[Scene 4: 45-60s] - Call to action: "Like and follow for more amazing content!"

Style: ${style}`
  }
}

async function processVideoGeneration(videoId: string, prompt: string, style: string, script: string) {
  try {
    console.log(`Starting video generation for video ID: ${videoId}`)
    
    // Update status to show progress
    await db.video.update({
      where: { id: videoId },
      data: { status: 'generating' }
    })

    // Create video directory
    const videoDir = join(process.cwd(), 'public', 'videos', videoId)
    await mkdir(videoDir, { recursive: true })

    // Create a simple video using ffmpeg with text overlay
    const videoPath = join(videoDir, 'video.mp4')
    const thumbnailPath = join(videoDir, 'thumbnail.jpg')
    
    // Create a video with text overlay using ffmpeg
    const ffmpegCommand = `ffmpeg -f lavfi -i color=c=purple:size=1080x1920:duration=60 -vf "drawtext=text='${prompt.replace(/'/g, "\\'")}':fontcolor=white:fontsize=60:x=(w-text_w)/2:y=(h-text_h)/2:box=1:boxcolor=black@0.5" -c:v libx264 -preset ultrafast -crf 23 "${videoPath}"`
    
    console.log('Executing ffmpeg command...')
    await execAsync(ffmpegCommand)
    
    // Create thumbnail from the video
    const thumbnailCommand = `ffmpeg -i "${videoPath}" -ss 00:00:01 -vframes 1 -q:v 2 "${thumbnailPath}"`
    await execAsync(thumbnailCommand)
    
    console.log('Video and thumbnail generated successfully')

    // Update video status to completed with real file paths
    await db.video.update({
      where: { id: videoId },
      data: {
        status: 'completed',
        videoUrl: `/videos/${videoId}/video.mp4`,
        thumbnailUrl: `/videos/${videoId}/thumbnail.jpg`,
        duration: 60, // 60 seconds
      }
    })

    console.log(`Video generation completed for video ID: ${videoId}`)

  } catch (error) {
    console.error('Error in video generation process:', error)
    
    // Update status to failed if there's an error
    await db.video.update({
      where: { id: videoId },
      data: { status: 'failed' }
    })
  }
}
