'use client'

import { useState } from 'react'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { ArrowLeft, Sparkles, Wand2, Palette, Mic, Music } from 'lucide-react'
import { videoStyles, voiceOptions, musicOptions } from '@/lib/utils'

export default function CreatePage() {
  const [formData, setFormData] = useState({
    prompt: '',
    title: '',
    style: 'realistic',
    voice: 'Adam',
    backgroundMusic: 'Ghost Arpeggios',
  })
  const [isGenerating, setIsGenerating] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsGenerating(true)

    try {
      const response = await fetch('/api/videos/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        await response.json()
        // Redirect to dashboard or show success message
        window.location.href = '/dashboard'
      } else {
        console.error('Error creating video')
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Link>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-8 w-8 text-purple-600" />
                <span className="text-2xl font-bold text-gray-900">StoryShort AI</span>
              </div>
            </div>
            <UserButton />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Create AI Video</h1>
            <p className="text-gray-600">
              Describe your video idea and let our AI create viral content for you
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Video Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Video Title
              </label>
              <input
                type="text"
                id="title"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., The Mysterious Story of Cleopatra"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            {/* Prompt */}
            <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
                <Wand2 className="inline h-4 w-4 mr-1" />
                Video Description
              </label>
              <textarea
                id="prompt"
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Describe your video idea... e.g., Create a video about the fascinating life of Cleopatra, focusing on her intelligence, political skills, and mysterious death. Make it engaging and suitable for social media."
                value={formData.prompt}
                onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
              />
            </div>

            {/* Video Style */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <Palette className="inline h-4 w-4 mr-1" />
                Video Style
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {videoStyles.map((style) => (
                  <label
                    key={style.value}
                    className={`relative flex cursor-pointer rounded-lg border p-3 focus:outline-none ${
                      formData.style === style.value
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-300 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="style"
                      value={style.value}
                      checked={formData.style === style.value}
                      onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                      className="sr-only"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">{style.label}</span>
                      <span className="text-sm text-gray-500">{style.description}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Voice Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <Mic className="inline h-4 w-4 mr-1" />
                Voice Selection
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {voiceOptions.map((voice) => (
                  <label
                    key={voice.value}
                    className={`relative flex cursor-pointer rounded-lg border p-3 focus:outline-none ${
                      formData.voice === voice.value
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-300 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="voice"
                      value={voice.value}
                      checked={formData.voice === voice.value}
                      onChange={(e) => setFormData({ ...formData, voice: e.target.value })}
                      className="sr-only"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">{voice.label}</span>
                      <span className="text-sm text-gray-500">{voice.description}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Background Music */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <Music className="inline h-4 w-4 mr-1" />
                Background Music
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {musicOptions.map((music) => (
                  <label
                    key={music.value}
                    className={`relative flex cursor-pointer rounded-lg border p-3 focus:outline-none ${
                      formData.backgroundMusic === music.value
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-300 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="backgroundMusic"
                      value={music.value}
                      checked={formData.backgroundMusic === music.value}
                      onChange={(e) => setFormData({ ...formData, backgroundMusic: e.target.value })}
                      className="sr-only"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">{music.label}</span>
                      <span className="text-sm text-gray-500">{music.description}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <Link
                href="/dashboard"
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isGenerating}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isGenerating ? (
                  <>
                    <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></span>
                    Generating...
                  </>
                ) : (
                  'Generate Video'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Tips */}
        <div className="mt-8 bg-purple-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-purple-900 mb-4">💡 Tips for better results</h3>
          <ul className="space-y-2 text-purple-800">
            <li>• Be specific about the topic and style you want</li>
            <li>• Include emotional elements to make content more engaging</li>
            <li>• Mention the target audience (TikTok, YouTube, etc.)</li>
            <li>• Keep descriptions focused but detailed</li>
            <li>• Use storytelling elements like conflict, resolution, or mystery</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
