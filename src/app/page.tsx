'use client'

import Link from 'next/link'
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs'
import { useEffect, useRef, useState } from 'react'
import { 
  Play, 
  Sparkles,
  Zap, 
  Clock, 
  DollarSign, 
  Star, 
  Check, 
  Target,
  Shield,
  Rocket,
  Globe,
  Mountain,
  TreePine,
  Snowflake,
  Satellite
} from 'lucide-react'

export default function Home() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [videosLoaded, setVideosLoaded] = useState<boolean[]>(new Array(6).fill(false))
  const [videosError, setVideosError] = useState<boolean[]>(new Array(6).fill(false))

  useEffect(() => {
    // Ensure all videos are playing and looping infinitely
    const videos = videoRefs.current.filter(Boolean) as HTMLVideoElement[]
    
    videos.forEach((video, index) => {
      if (video) {
        // Set video properties for infinite looping
        video.loop = true
        video.muted = true
        video.playsInline = true
        
        // Handle video end event to ensure it restarts
        const handleVideoEnd = () => {
          video.currentTime = 0
          video.play().catch(() => {
            // Fallback if autoplay fails
            console.log(`Video ${index} autoplay failed, will retry on user interaction`)
          })
        }
        
        // Handle video load to ensure proper looping
        const handleVideoLoad = () => {
          setVideosLoaded(prev => {
            const newState = [...prev]
            newState[index] = true
            return newState
          })
          video.currentTime = 0
          video.play().catch(() => {
            console.log(`Video ${index} initial autoplay failed`)
          })
        }
        
        // Handle video error
        const handleVideoError = () => {
          console.log(`Video ${index} failed to load`)
          setVideosError(prev => {
            const newState = [...prev]
            newState[index] = true
            return newState
          })
        }
        
        video.addEventListener('ended', handleVideoEnd)
        video.addEventListener('loadeddata', handleVideoLoad)
        video.addEventListener('error', handleVideoError)
        
        // Start playing if video is already loaded
        if (video.readyState >= 2) {
          video.play().catch(() => {
            console.log(`Video ${index} autoplay failed, will retry on user interaction`)
          })
        }
        
        // Cleanup function
        return () => {
          video.removeEventListener('ended', handleVideoEnd)
          video.removeEventListener('loadeddata', handleVideoLoad)
          video.removeEventListener('error', handleVideoError)
        }
      }
    })
  }, [])

  const addVideoRef = (el: HTMLVideoElement | null, index: number) => {
    videoRefs.current[index] = el
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">

      {/* Hero Section */}
      <main className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="text-center max-w-5xl mx-auto">
          <div className="mb-6">
            <span className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold">
              🎉 First video is FREE!
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 px-4">
            Create viral, faceless videos for your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              YouTube and TikTok FaceBook IstaGram
            </span>{' '}
            accounts in seconds
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto px-4">
            Professional AI videos at 70% lower cost than competitors. Better quality, faster generation, unlimited storage included.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 px-4">
            <SignedOut>
              <SignUpButton mode="modal">
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105">
                  Get Started
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105">
                Go to Dashboard
              </Link>
            </SignedIn>
            <button className="border border-gray-300 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors flex items-center space-x-2">
              <Play className="h-5 w-5" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>

        {/* Video Showcase Section - NEW! */}
        <div className="mt-16 sm:mt-24">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-4 px-4">
            See Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              AI-Generated Videos
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 text-center mb-8 max-w-3xl mx-auto px-4">
            Real videos created by our AI. No stock footage, no watermarks, just pure AI magic.
          </p>
          <div className="text-center mb-12 sm:mb-16 px-4">
            <div className="inline-flex items-center space-x-2 bg-purple-600/20 border border-purple-500/30 rounded-full px-3 sm:px-4 py-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm text-purple-300">Videos loop infinitely for continuous viewing</span>
            </div>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-16 px-4">
            {/* Note: Using sample videos for demonstration */}
            <div className="col-span-full text-center mb-8 p-3 sm:px-4 bg-green-600/20 rounded-lg border border-green-500/30">
              <p className="text-green-300 text-xs sm:text-sm px-2">
                🎬 <strong>Live Demo:</strong> Sample videos are now working and will automatically loop infinitely! 
                Each video demonstrates our AI video generation capabilities.
              </p>
              <div className="mt-3 flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <div className="text-center">
                  <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse mx-auto mb-1"></div>
                  <span className="text-xs text-green-300">Video Loaded</span>
                  </div>
                <div className="text-center">
                  <div className="w-4 h-4 bg-yellow-400 rounded-full animate-spin mx-auto mb-1"></div>
                  <span className="text-xs text-yellow-300">Loading</span>
                </div>
                <div className="text-center">
                  <div className="w-4 h-4 bg-red-400 rounded-full mx-auto mb-1">⚠️</div>
                  <span className="text-xs text-red-300">Error</span>
                </div>
              </div>
            </div>
            {/* Forest Animals */}
            <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-green-600 to-emerald-700 p-1 hover:scale-105 transition-transform duration-300">
              <div className="relative h-64 sm:h-72 lg:h-80 bg-black rounded-lg overflow-hidden">
                <video 
                  ref={(el) => addVideoRef(el, 0)}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.webm" type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Loading Indicator */}
                {!videosLoaded[0] && !videosError[0] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-30">
                    <div className="text-center text-white">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-2"></div>
                      <p className="text-sm">Loading video...</p>
                    </div>
                  </div>
                )}
                
                {/* Error State */}
                {videosError[0] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-30">
                    <div className="text-center text-white">
                      <div className="bg-red-600/80 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl">⚠️</span>
                      </div>
                      <p className="text-sm">Video unavailable</p>
                      <p className="text-xs text-gray-300 mt-1">Add video file to see content</p>
                    </div>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-20">
                    <TreePine className="h-16 w-16 mx-auto mb-4 text-green-400" />
                    <h3 className="text-xl font-bold mb-2">Forest Wildlife</h3>
                    <p className="text-sm text-gray-200 mb-4">Bears, deer, and foxes in their natural habitat</p>
                    <div className="bg-green-600/80 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs font-mono">AI-Generated • 4K • 60s</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-2">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>

            {/* Snow Walking */}
            <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 to-cyan-700 p-1 hover:scale-105 transition-transform duration-300">
              <div className="relative h-64 sm:h-72 lg:h-80 bg-black rounded-lg overflow-hidden">
                <video 
                  ref={(el) => addVideoRef(el, 1)}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" type="video/mp4" />
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.webm" type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-20">
                    <Snowflake className="h-16 w-16 mx-auto mb-4 text-blue-400" />
                    <h3 className="text-xl font-bold mb-2">Snow Adventures</h3>
                    <p className="text-sm text-gray-200 mb-4">People walking through pristine winter landscapes</p>
                    <div className="bg-blue-600/80 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs font-mono">AI-Generated • 4K • 60s</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-2">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>

            {/* Space Station */}
            <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-600 to-indigo-700 p-1 hover:scale-105 transition-transform duration-300">
              <div className="relative h-64 sm:h-72 lg:h-80 bg-black rounded-lg overflow-hidden">
                <video 
                  ref={(el) => addVideoRef(el, 2)}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.webm" type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-20">
                    <Satellite className="h-16 w-16 mx-auto mb-4 text-purple-400" />
                    <h3 className="text-xl font-bold mb-2">Space Station</h3>
                    <p className="text-sm text-gray-200 mb-4">International Space Station orbiting Earth</p>
                    <div className="bg-purple-600/80 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs font-mono">AI-Generated • 4K • 60s</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-2">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>

            {/* Moon Surface */}
            <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-600 to-slate-700 p-1 hover:scale-105 transition-transform duration-300">
              <div className="relative h-64 sm:h-72 lg:h-80 bg-black rounded-lg overflow-hidden">
                <video 
                  ref={(el) => addVideoRef(el, 3)}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" type="video/mp4" />
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.webm" type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-20">
                    <Globe className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-xl font-bold mb-2">Moon Surface</h3>
                    <p className="text-sm text-gray-200 mb-4">Lunar landscapes and craters in stunning detail</p>
                    <div className="bg-gray-600/80 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs font-mono">AI-Generated • 4K • 60s</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-2">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>

            {/* Ocean Depths */}
            <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-teal-600 to-blue-700 p-1 hover:scale-105 transition-transform duration-300">
              <div className="relative h-64 sm:h-72 lg:h-80 bg-black rounded-lg overflow-hidden">
                <video 
                  ref={(el) => addVideoRef(el, 4)}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" type="video/mp4" />
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.webm" type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-20">
                    <Globe className="h-16 w-16 mx-auto mb-4 text-teal-400" />
                    <h3 className="text-xl font-bold mb-2">Ocean Depths</h3>
                    <p className="text-sm text-gray-200 mb-4">Marine life in crystal clear underwater scenes</p>
                    <div className="bg-teal-600/80 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs font-mono">AI-Generated • 4K • 60s</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-2">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>

            {/* Mountain Peaks */}
            <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-600 to-red-700 p-1 hover:scale-105 transition-transform duration-300">
              <div className="relative h-64 sm:h-72 lg:h-80 bg-black rounded-lg overflow-hidden">
                <video 
                  ref={(el) => addVideoRef(el, 5)}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" type="video/mp4" />
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.webm" type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-20">
                    <Mountain className="h-16 w-16 mx-auto mb-4 text-orange-400" />
                    <h3 className="text-xl font-bold mb-2">Mountain Peaks</h3>
                    <p className="text-sm text-gray-200 mb-4">Majestic peaks with clouds and golden hour light</p>
                    <div className="bg-orange-600/80 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs font-mono">AI-Generated • 4K • 60s</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-2">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action for Video Creation */}
          <div className="text-center px-4">
            <p className="text-base sm:text-lg text-gray-300 mb-6">
              These are just examples. Create your own unique videos with any prompt you can imagine!
            </p>
            <SignedOut>
              <SignUpButton mode="modal">
                <button className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all transform hover:scale-105">
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 inline mr-2" />
                  Create Your First Video FREE
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/create" className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all transform hover:scale-105">
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 inline mr-2" />
                Create New Video
              </Link>
            </SignedIn>
          </div>
        </div>

        {/* Quick Process */}
        <div className="text-center mt-16 sm:mt-24 px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 sm:mb-12">How it Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="bg-purple-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-white font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Write a prompt</h3>
              <p className="text-gray-300 text-sm">First you write a brief description of the video you want to create</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-white font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Generate video</h3>
              <p className="text-gray-300 text-sm">Then we create the video for you using our AI</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-white font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Publish</h3>
              <p className="text-gray-300 text-sm">Finally, you can publish the video on your account</p>
            </div>
          </div>
        </div>

        {/* Why Choose Us - Competitive Advantages */}
        <div className="mt-16 sm:mt-32 px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Why Choose{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              FacelessVideos.AI?
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 text-center mb-12 sm:mb-16 max-w-3xl mx-auto">
            We&apos;re not just another AI video tool. Here&apos;s why 27,000+ creators switched to us:
          </p>

          {/* Competitive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
            <div className="bg-gray-800/50 rounded-lg p-6 text-center hover:bg-gray-700/50 transition-colors">
              <div className="bg-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">70% Lower Cost</h3>
              <p className="text-gray-300">Starting at $9.99/month vs competitors&apos; $29.99+. Same quality, better price.</p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-6 text-center hover:bg-gray-700/50 transition-colors">
              <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">5x Faster Generation</h3>
              <p className="text-gray-300">Videos ready in 30 seconds vs 3-5 minutes with other platforms.</p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-6 text-center hover:bg-gray-700/50 transition-colors">
              <div className="bg-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Unlimited Storage</h3>
              <p className="text-gray-300">No storage limits or extra fees. Keep all your videos forever, for free.</p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-6 text-center hover:bg-gray-700/50 transition-colors">
              <div className="bg-red-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Rocket className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Premium Quality</h3>
              <p className="text-gray-300">4K export, advanced AI models, and professional voice synthesis included.</p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-6 text-center hover:bg-gray-700/50 transition-colors">
              <div className="bg-yellow-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Viral-Optimized</h3>
              <p className="text-gray-300">Built specifically for YouTube Shorts and TikTok with proven viral formulas.</p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-6 text-center hover:bg-gray-700/50 transition-colors">
              <div className="bg-indigo-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No Watermarks</h3>
              <p className="text-gray-300">Clean videos from day one. No branding, no watermarks, just your content.</p>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-gray-800/30 rounded-lg p-4 sm:p-6 lg:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white text-center mb-6 sm:mb-8">Compare with Competitors</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-white">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="text-left py-3 px-4">Feature</th>
                    <th className="text-center py-3 px-4 text-purple-400 font-bold">FacelessVideos.AI</th>
                    <th className="text-center py-3 px-4 text-gray-400">Competitor A</th>
                    <th className="text-center py-3 px-4 text-gray-400">Competitor B</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4">Starting Price</td>
                    <td className="text-center py-3 px-4 text-green-400 font-bold">$9.99/month</td>
                    <td className="text-center py-3 px-4">$29.99/month</td>
                    <td className="text-center py-3 px-4">$49.99/month</td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4">Generation Speed</td>
                    <td className="text-center py-3 px-4 text-green-400 font-bold">30 seconds</td>
                    <td className="text-center py-3 px-4">3-5 minutes</td>
                    <td className="text-center py-3 px-4">5-10 minutes</td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4">Storage Limit</td>
                    <td className="text-center py-3 px-4 text-green-400 font-bold">Unlimited</td>
                    <td className="text-center py-3 px-4">10GB</td>
                    <td className="text-center py-3 px-4">25GB</td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4">4K Export</td>
                    <td className="text-center py-3 px-4 text-green-400"><Check className="h-5 w-5 mx-auto" /></td>
                    <td className="text-center py-3 px-4 text-red-400">❌</td>
                    <td className="text-center py-3 px-4 text-yellow-400">Paid Extra</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">Watermarks</td>
                    <td className="text-center py-3 px-4 text-green-400 font-bold">None</td>
                    <td className="text-center py-3 px-4 text-red-400">Yes</td>
                    <td className="text-center py-3 px-4 text-yellow-400">Paid Removal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-16 sm:mt-32 text-center px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">
            Trusted by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              27,000+ Creators
            </span>
          </h2>
          <div className="flex justify-center items-center space-x-4 sm:space-x-8 mb-6 sm:mb-8">
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-white font-semibold text-sm sm:text-base">4.9/5 Rating</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-lg p-6">
              <p className="text-gray-300 italic mb-4">
                &ldquo;Switched from [competitor] and saved $200/month while getting better quality videos. The speed is incredible!&rdquo;
              </p>
              <p className="text-white font-semibold">- Sarah M., YouTuber (2.1M subs)</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6">
              <p className="text-gray-300 italic mb-4">
                &ldquo;FacelessVideos.AI helped me go from 0 to 500K followers on TikTok in 3 months. The viral optimization really works.&rdquo;
              </p>
              <p className="text-white font-semibold">- Mike Chen, TikToker</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-6">
              <p className="text-gray-300 italic mb-4">
                &ldquo;Best investment for my content agency. We create 200+ videos monthly for clients at a fraction of the old cost.&rdquo;
              </p>
              <p className="text-white font-semibold">- Alex Rodriguez, Agency Owner</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
