import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'
import { formatDate, truncateText } from '@/lib/utils'
import { ArrowLeft, Sparkles, Search, Filter, Play, Clock, User } from 'lucide-react'
import VideoFilters from '@/components/VideoFilters'

async function getVideos(page: number = 1, search?: string, status?: string) {
  const limit = 20
  const offset = (page - 1) * limit

  const where: {
    OR?: Array<{
      title?: { contains: string; mode: 'insensitive' };
      prompt?: { contains: string; mode: 'insensitive' };
      user?: { email: { contains: string; mode: 'insensitive' } };
    }>;
    status?: string;
  } = {}
  
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' as const } },
      { prompt: { contains: search, mode: 'insensitive' as const } },
      { user: { email: { contains: search, mode: 'insensitive' as const } } }
    ]
  }

  if (status && status !== 'all') {
    where.status = status
  }

  const [videos, totalCount] = await Promise.all([
    db.video.findMany({
      where,
      skip: offset,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true,
          }
        }
      }
    }),
    db.video.count({ where })
  ])

  return {
    videos,
    totalCount,
    totalPages: Math.ceil(totalCount / limit)
  }
}

export default async function AdminVideosPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; status?: string }>
}) {
  await requireAdmin()

  const params = await searchParams
  const page = parseInt(params.page || '1')
  const search = params.search || ''
  const status = params.status || 'all'
  const data = await getVideos(page, search, status)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Admin
              </Link>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-8 w-8 text-purple-600" />
                <span className="text-2xl font-bold text-gray-900">Video Management</span>
              </div>
            </div>
            <nav className="flex items-center space-x-6">
              <Link href="/dashboard" className="text-gray-700 hover:text-purple-600">
                User Dashboard
              </Link>
              <UserButton />
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Videos</h1>
          <p className="text-gray-600 mt-1">Monitor and manage video generation</p>
        </div>

        {/* Search and Filters */}
        <VideoFilters initialSearch={search} initialStatus={status} />

        {/* Videos Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              {data.totalCount} videos found
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Video
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Style
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.videos.map((video) => (
                  <tr key={video.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-start space-x-3">
                        <div className="h-12 w-16 rounded bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                          {video.thumbnailUrl ? (
                            <img
                              src={video.thumbnailUrl}
                              alt={video.title}
                              className="w-full h-full object-cover rounded"
                            />
                          ) : (
                            <Play className="h-6 w-6 text-white" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 truncate">
                            {video.title}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {truncateText(video.prompt, 100)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                          <User className="h-4 w-4 text-purple-600" />
                        </div>
                        <div className="ml-2">
                          <div className="text-sm font-medium text-gray-900">
                            {video.user.firstName && video.user.lastName
                              ? `${video.user.firstName} ${video.user.lastName}`
                              : 'User'}
                          </div>
                          <div className="text-xs text-gray-500">{video.user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        video.status === 'completed' 
                          ? 'bg-green-100 text-green-800'
                          : video.status === 'generating'
                          ? 'bg-yellow-100 text-yellow-800'
                          : video.status === 'failed'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {video.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="capitalize">{video.style}</span>
                      <div className="text-xs text-gray-500">{video.voice}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {video.duration ? (
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1 text-gray-400" />
                          {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(video.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        {video.videoUrl && (
                          <Link
                            href={video.videoUrl}
                            target="_blank"
                            className="text-purple-600 hover:text-purple-900"
                          >
                            View
                          </Link>
                        )}
                        <Link
                          href={`/admin/videos/${video.id}`}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          Details
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing {((page - 1) * 20) + 1} to {Math.min(page * 20, data.totalCount)} of {data.totalCount} videos
                </div>
                <div className="flex items-center space-x-2">
                  {page > 1 && (
                    <Link
                      href={`/admin/videos?page=${page - 1}${search ? `&search=${search}` : ''}${status !== 'all' ? `&status=${status}` : ''}`}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Previous
                    </Link>
                  )}
                  <span className="px-3 py-1 bg-purple-600 text-white rounded-md text-sm">
                    {page}
                  </span>
                  {page < data.totalPages && (
                    <Link
                      href={`/admin/videos?page=${page + 1}${search ? `&search=${search}` : ''}${status !== 'all' ? `&status=${status}` : ''}`}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Next
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {data.videos.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500">
              {search ? 'No videos found matching your search.' : 'No videos found.'}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
