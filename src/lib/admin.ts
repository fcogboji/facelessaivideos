import { currentUser } from '@clerk/nextjs/server'
import { db } from './db'
import { redirect } from 'next/navigation'

async function retryDatabaseOperation<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await operation()
    } catch (error: unknown) {
      if (i === maxRetries - 1) throw error
      
      // If it's a connection timeout, wait and retry
      if (error instanceof Error && (error.message?.includes('connection pool') || error.message?.includes('timeout'))) {
        console.log(`Database connection attempt ${i + 1} failed, retrying in ${delay}ms...`)
        await new Promise(resolve => setTimeout(resolve, delay))
        delay *= 2 // Exponential backoff
        continue
      }
      
      throw error
    }
  }
  throw new Error('Max retries exceeded')
}

export async function requireAdmin() {
  const user = await currentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  const dbUser = await retryDatabaseOperation(async () => {
    return await db.user.findUnique({
      where: { clerkId: user.id }
    })
  })

  if (!dbUser || dbUser.role !== 'admin') {
    redirect('/dashboard?error=unauthorized')
  }

  return { user, dbUser }
}

export async function isAdmin(clerkId: string): Promise<boolean> {
  const dbUser = await retryDatabaseOperation(async () => {
    return await db.user.findUnique({
      where: { clerkId }
    })
  })

  return dbUser?.role === 'admin'
}

export async function getAdminStats() {
  const [totalUsers, totalVideos, totalSubscriptions, recentUsers] = await retryDatabaseOperation(async () => {
    return await Promise.all([
      db.user.count(),
      db.video.count(),
      db.subscription.count({
        where: {
          status: 'active'
        }
      }),
      db.user.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          subscriptionTier: true,
          creditsUsed: true,
          creditsLimit: true,
          createdAt: true,
        }
      })
    ])
  })

  return {
    totalUsers,
    totalVideos,
    totalSubscriptions,
    recentUsers
  }
}
