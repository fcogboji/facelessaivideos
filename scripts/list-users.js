const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function listUsers() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        clerkId: true,
        createdAt: true
      },
      orderBy: { createdAt: 'desc' }
    })

    if (users.length === 0) {
      console.log('❌ No users found in database')
      console.log('Make sure you have signed up at least once through the app')
      return
    }

    console.log(`📋 Found ${users.length} user(s) in database:\n`)
    
    users.forEach((user, index) => {
      console.log(`${index + 1}. ${user.email}`)
      console.log(`   Name: ${user.firstName || 'N/A'} ${user.lastName || 'N/A'}`)
      console.log(`   Role: ${user.role}`)
      console.log(`   Clerk ID: ${user.clerkId}`)
      console.log(`   Created: ${user.createdAt.toISOString()}`)
      console.log('')
    })

    const adminUsers = users.filter(u => u.role === 'admin')
    console.log(`👑 Admin users: ${adminUsers.length}`)
    
    if (adminUsers.length > 0) {
      adminUsers.forEach(admin => {
        console.log(`   - ${admin.email}`)
      })
    }

  } catch (error) {
    console.error('❌ Error listing users:', error)
  } finally {
    await prisma.$disconnect()
  }
}

listUsers()
