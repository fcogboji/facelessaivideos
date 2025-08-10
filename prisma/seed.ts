import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create sample templates
  const templates = [
    {
      name: 'Historical Mystery',
      description: 'Create engaging videos about mysterious historical events',
      category: 'historical',
      promptTemplate: 'Create a mysterious and engaging video about {topic} from history. Focus on the unknown aspects, conspiracy theories, and dramatic elements that would captivate a social media audience. Make it suitable for TikTok/YouTube Shorts.',
    },
    {
      name: 'Horror Story',
      description: 'Generate spine-chilling horror narratives',
      category: 'horror',
      promptTemplate: 'Create a terrifying horror story about {topic}. Build suspense, include jump scares in the narrative, and create an atmosphere of dread. Perfect for horror content creators.',
    },
    {
      name: 'Adventure Tale',
      description: 'Epic adventure stories that inspire',
      category: 'adventure',
      promptTemplate: 'Tell an epic adventure story about {topic}. Include challenges, triumph over adversity, and inspiring moments. Make it exciting and motivational for viewers.',
    },
    {
      name: 'Space Exploration',
      description: 'Fascinating stories about space and astronomy',
      category: 'science',
      promptTemplate: 'Create an educational yet entertaining video about {topic} related to space exploration or astronomy. Include mind-blowing facts and visually stunning descriptions.',
    },
    {
      name: 'True Crime',
      description: 'Gripping true crime narratives',
      category: 'crime',
      promptTemplate: 'Tell a compelling true crime story about {topic}. Focus on the investigation, key evidence, and resolution. Make it engaging while being respectful to victims.',
    },
    {
      name: 'Mythology & Legends',
      description: 'Ancient myths and legendary tales',
      category: 'mythology',
      promptTemplate: 'Create a captivating video about the myth or legend of {topic}. Explain its origins, cultural significance, and why it continues to fascinate people today.',
    }
  ]

  for (const template of templates) {
    await prisma.template.upsert({
      where: { name: template.name },
      update: template,
      create: template,
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
