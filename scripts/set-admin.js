const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function setAdminRole(email) {
  try {
    if (!email) {
      console.error('Please provide an email address')
      console.log('Usage: node scripts/set-admin.js your-email@example.com')
      return
    }

    // First, let's find the user
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        clerkId: true
      }
    })

    if (!user) {
      console.log(`❌ User with email "${email}" not found in database`)
      console.log('Make sure the user has signed up at least once')
      return
    }

    console.log('👤 Found user:')
    console.log(`   Email: ${user.email}`)
    console.log(`   Name: ${user.firstName} ${user.lastName}`)
    console.log(`   Current role: ${user.role}`)
    console.log(`   Clerk ID: ${user.clerkId}`)

    if (user.role === 'admin') {
      console.log('✅ User is already an admin!')
      return
    }

    // Update user role to admin
    const updatedUser = await prisma.user.update({
      where: { email },
      data: { role: 'admin' },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true
      }
    })

    console.log('\n🎉 Successfully updated user role!')
    console.log(`   Email: ${updatedUser.email}`)
    console.log(`   Name: ${updatedUser.firstName} ${updatedUser.lastName}`)
    console.log(`   New role: ${updatedUser.role}`)
    console.log('\n✨ The user should now see the Admin Panel in their dashboard!')

  } catch (error) {
    console.error('❌ Error setting admin role:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Get email from command line argument
const email = process.argv[2]
setAdminRole(email)
