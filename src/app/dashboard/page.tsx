'use client'

import { UserButton } from '@clerk/nextjs'
import { useUser } from '@clerk/nextjs'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Plus, Sparkles, Video, CreditCard, Clock, Settings } from 'lucide-react'
import { useEffect, useState } from 'react'
import { formatCredits, formatDate } from '@/lib/utils'

interface Video {
  id: string
  title: string
  script: string | null
  status: string
  thumbnailUrl: string | null
  videoUrl: string | null
  createdAt: string
}

interface UserData {
  id: string
  email: string
  firstName: string | null
  lastName: string | null
  subscriptionTier: string
  creditsUsed: number
  creditsLimit: number
  role: string
  videos: Video[]
}

export default function DashboardPage() {
  const { user, isLoaded } = useUser()
  const router = useRouter()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isLoaded) return
    
    if (!user) {
      router.push('/sign-in')
      return
    }

    fetchUserData()
  }, [user, isLoaded, router])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/user/dashboard')
      if (response.ok) {
        const data = await response.json()
        setUserData(data)
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setLoading(false)
    }
  }

  const copyScript = async (script: string) => {
    try {
      await navigator.clipboard.writeText(script)
      // You could add a toast notification here
      alert('Script copied to clipboard!')
    } catch (error) {
      console.error('Failed to copy script:', error)
    }
  }

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Failed to load user data</p>
        </div>
      </div>
    )
  }

  const userIsAdmin = userData.role === 'admin'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Video className="h-8 w-8 text-purple-600" />
              <span className="text-2xl font-bold text-gray-900">FacelessVideos.AI</span>
            </div>
            <nav className="flex items-center space-x-6">
              <Link href="/pricing" className="text-gray-700 hover:text-purple-600">
                Pricing
              </Link>
              <UserButton />
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <CreditCard className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Credits Remaining</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCredits(userData.creditsLimit - userData.creditsUsed)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Video className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Videos Created</p>
                <p className="text-2xl font-bold text-gray-900">{userData.videos.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Last Created</p>
                <p className="text-2xl font-bold text-gray-900">
                  {userData.videos.length > 0 
                    ? formatDate(new Date(userData.videos[0].createdAt))
                    : 'Never'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Quick Actions</h2>
              <p className="text-gray-600">Create your next viral video</p>
            </div>
            <Link
              href="/create"
              className="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Video
            </Link>
          </div>
        </div>

        {/* Recent Videos */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Videos</h2>
          </div>
          
          {userData.videos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
              {userData.videos.map((video) => (
                <div key={video.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="h-40 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                    {video.thumbnailUrl && video.thumbnailUrl.startsWith('/videos/') ? (
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Video className="h-12 w-12 text-white" />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{video.title}</h3>
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <Clock className="h-4 w-4 mr-1" />
                      {formatDate(new Date(video.createdAt))}
                    </div>
                    
                    {/* Show script preview for completed videos */}
                    {video.status === 'completed' && video.script && (
                      <div className="mb-3 p-3 bg-gray-50 rounded-md">
                        <p className="text-sm text-gray-700 line-clamp-3">
                          {video.script.length > 150 
                            ? `${video.script.substring(0, 150)}...` 
                            : video.script
                          }
                        </p>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        video.status === 'completed' 
                          ? 'bg-green-100 text-green-800'
                          : video.status === 'generating'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {video.status}
                      </span>
                      {video.status === 'completed' ? (
                        <div className="flex space-x-2">
                          {video.videoUrl && video.videoUrl.startsWith('/videos/') ? (
                            <Link
                              href={video.videoUrl}
                              className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                              target="_blank"
                            >
                              View Video
                            </Link>
                          ) : (
                            <span className="text-sm text-gray-500">Script Generated</span>
                          )}
                          <button 
                            onClick={() => copyScript(video.script || '')}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            Copy Script
                          </button>
                        </div>
                      ) : video.status === 'generating' ? (
                        <span className="text-sm text-yellow-600">Processing...</span>
                      ) : (
                        <span className="text-sm text-red-600">Failed</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No videos yet</h3>
              <p className="text-gray-600 mb-4">Create your first AI video to get started</p>
              <Link
                href="/create"
                className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors"
              >
                <Plus className="h-5 w-5 mr-2" />
                Create Video
              </Link>
            </div>
          )}
        </div>

        {/* Admin Panel Access */}
        {userIsAdmin && (
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-lg p-6 mt-8">
            <div className="flex items-center justify-between">
              <div className="text-white">
                <h3 className="text-xl font-bold mb-1">Admin Panel</h3>
                <p className="text-red-100">Access system administration and analytics</p>
              </div>
              <Link
                href="/admin"
                className="bg-white text-red-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center"
              >
                <Settings className="h-5 w-5 mr-2" />
                Open Admin Panel
              </Link>
            </div>
          </div>
        )}

        {/* Upgrade Banner */}
        {userData.subscriptionTier === 'free' && (
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 mt-8">
            <div className="flex items-center justify-between">
              <div className="text-white">
                <h3 className="text-xl font-bold mb-1">Upgrade to Pro</h3>
                <p className="text-purple-100">Get more credits and unlock premium features</p>
              </div>
              <Link
                href="/pricing"
                className="bg-white text-purple-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Upgrade Now
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
