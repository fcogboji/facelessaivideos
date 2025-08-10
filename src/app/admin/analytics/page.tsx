import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'
import { formatCredits, formatDate } from '@/lib/utils'
import { 
  ArrowLeft, 
  Sparkles, 
  TrendingUp, 
  TrendingDown,
  Users,
  Video,
  CreditCard,
  Calendar,
  BarChart3
} from 'lucide-react'

async function getAnalytics() {
  const now = new Date()
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

  // Get basic stats
  const [
    totalUsers,
    totalUsersLast30Days,
    totalVideos,
    totalVideosLast30Days,
    activeSubscriptions,
    totalCreditsUsed,
    revenueData
  ] = await Promise.all([
    db.user.count(),
    db.user.count({
      where: { createdAt: { gte: thirtyDaysAgo } }
    }),
    db.video.count(),
    db.video.count({
      where: { createdAt: { gte: thirtyDaysAgo } }
    }),
    db.subscription.count({
      where: { status: 'active' }
    }),
    db.video.aggregate({
      _sum: { creditsUsed: true }
    }),
    // Placeholder for revenue - would integrate with Stripe in production
    Promise.resolve({ total: 0, thisMonth: 0 })
  ])

  // Get daily stats for the last 30 days
  const dailyStats = await db.$queryRaw`
    SELECT 
      DATE(created_at) as date,
      COUNT(CASE WHEN table_name = 'users' THEN 1 END) as new_users,
      COUNT(CASE WHEN table_name = 'videos' THEN 1 END) as new_videos
    FROM (
      SELECT created_at, 'users' as table_name FROM users WHERE created_at >= ${thirtyDaysAgo}
      UNION ALL
      SELECT created_at, 'videos' as table_name FROM videos WHERE created_at >= ${thirtyDaysAgo}
    ) combined
    GROUP BY DATE(created_at)
    ORDER BY date DESC
    LIMIT 30
  ` as Array<{
    date: Date
    new_users: bigint
    new_videos: bigint
  }>

  // Get video status distribution
  const videoStatusStats = await db.video.groupBy({
    by: ['status'],
    _count: { status: true }
  })

  // Get subscription tier distribution
  const subscriptionTierStats = await db.user.groupBy({
    by: ['subscriptionTier'],
    _count: { subscriptionTier: true }
  })

  // Get top users by video count
  const topUsers = await db.user.findMany({
    select: {
      email: true,
      firstName: true,
      lastName: true,
      subscriptionTier: true,
      _count: {
        select: { videos: true }
      }
    },
    orderBy: {
      videos: { _count: 'desc' }
    },
    take: 10
  })

  return {
    totalUsers,
    totalUsersLast30Days,
    totalVideos,
    totalVideosLast30Days,
    activeSubscriptions,
    totalCreditsUsed: totalCreditsUsed._sum.creditsUsed || 0,
    revenue: revenueData,
    dailyStats: dailyStats.map(stat => ({
      ...stat,
      new_users: Number(stat.new_users),
      new_videos: Number(stat.new_videos)
    })),
    videoStatusStats,
    subscriptionTierStats,
    topUsers
  }
}

export default async function AdminAnalyticsPage() {
  await requireAdmin()
  const analytics = await getAnalytics()

  const userGrowthRate = analytics.totalUsers > 0 
    ? ((analytics.totalUsersLast30Days / analytics.totalUsers) * 100).toFixed(1)
    : '0'

  const videoGrowthRate = analytics.totalVideos > 0 
    ? ((analytics.totalVideosLast30Days / analytics.totalVideos) * 100).toFixed(1)
    : '0'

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
                <span className="text-2xl font-bold text-gray-900">Analytics</span>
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
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-1">Track platform performance and user engagement</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{formatCredits(analytics.totalUsers)}</p>
              </div>
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600">{userGrowthRate}%</span>
              <span className="text-gray-500 ml-1">last 30 days</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Videos</p>
                <p className="text-2xl font-bold text-gray-900">{formatCredits(analytics.totalVideos)}</p>
              </div>
              <div className="p-2 bg-green-100 rounded-lg">
                <Video className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600">{videoGrowthRate}%</span>
              <span className="text-gray-500 ml-1">last 30 days</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Subscriptions</p>
                <p className="text-2xl font-bold text-gray-900">{formatCredits(analytics.activeSubscriptions)}</p>
              </div>
              <div className="p-2 bg-purple-100 rounded-lg">
                <CreditCard className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm">
              <span className="text-gray-500">Paying customers</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Credits Used</p>
                <p className="text-2xl font-bold text-gray-900">{formatCredits(analytics.totalCreditsUsed)}</p>
              </div>
              <div className="p-2 bg-yellow-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm">
              <span className="text-gray-500">Total consumed</span>
            </div>
          </div>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Video Status Distribution */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Video Status Distribution</h3>
            <div className="space-y-3">
              {analytics.videoStatusStats.map((stat) => (
                <div key={stat.status} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${
                      stat.status === 'completed' ? 'bg-green-500' :
                      stat.status === 'generating' ? 'bg-yellow-500' :
                      stat.status === 'failed' ? 'bg-red-500' : 'bg-gray-500'
                    }`}></div>
                    <span className="capitalize text-gray-700">{stat.status}</span>
                  </div>
                  <span className="font-medium text-gray-900">{stat._count.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Subscription Tier Distribution */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Subscription Tiers</h3>
            <div className="space-y-3">
              {analytics.subscriptionTierStats.map((stat) => (
                <div key={stat.subscriptionTier} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${
                      stat.subscriptionTier === 'premium' ? 'bg-purple-500' :
                      stat.subscriptionTier === 'pro' ? 'bg-blue-500' : 'bg-gray-500'
                    }`}></div>
                    <span className="capitalize text-gray-700">{stat.subscriptionTier}</span>
                  </div>
                  <span className="font-medium text-gray-900">{stat._count.subscriptionTier}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity Chart Placeholder */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Daily Activity (Last 30 Days)</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Chart visualization would go here</p>
              <p className="text-sm text-gray-400">
                Integration with charting library (Chart.js, Recharts, etc.)
              </p>
            </div>
          </div>
          
          {/* Show recent data points as text for now */}
          <div className="mt-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Recent Daily Stats:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              {analytics.dailyStats.slice(0, 4).map((day, index) => (
                <div key={index} className="text-center p-2 bg-gray-50 rounded">
                  <div className="font-medium text-gray-900">{formatDate(day.date)}</div>
                  <div className="text-blue-600">+{day.new_users} users</div>
                  <div className="text-green-600">+{day.new_videos} videos</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Users */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Most Active Users</h3>
            <p className="text-sm text-gray-600">Users with the most videos created</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {analytics.topUsers.map((user, index) => (
                <div key={user.email} className="flex items-center justify-between py-2">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-purple-600">#{index + 1}</span>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">
                        {user.firstName && user.lastName 
                          ? `${user.firstName} ${user.lastName}` 
                          : user.email}
                      </p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      user.subscriptionTier === 'premium' 
                        ? 'bg-purple-100 text-purple-700'
                        : user.subscriptionTier === 'pro'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {user.subscriptionTier}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {user._count.videos} videos
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
