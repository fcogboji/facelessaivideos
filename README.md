# StoryShort AI Clone

A clone of StoryShort AI - an AI-powered video generation platform that creates viral faceless videos automatically. Built with Next.js 15, Neon PostgreSQL, Prisma, Stripe, and Clerk.

## Features

- 🎥 AI-powered video generation
- 🎨 Multiple video styles (Realistic, Anime, Cartoon, Japanese Ink, etc.)
- 🎙️ Voice generation with multiple voice options
- 🎵 Background music selection
- 💳 Stripe integration for subscriptions
- 🔐 Authentication with Clerk
- 📱 Responsive design
- ⚡ Built with Next.js 15 and Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 15, React, Tailwind CSS, TypeScript
- **Database**: Neon PostgreSQL with Prisma ORM
- **Authentication**: Clerk
- **Payments**: Stripe
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI Integration**: OpenAI API, ElevenLabs API (placeholders included)

## Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A Neon PostgreSQL database
- Clerk account for authentication
- Stripe account for payments
- OpenAI API key (optional, for actual AI functionality)
- ElevenLabs API key (optional, for voice generation)

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Environment Variables

Update `.env.local` with your actual values:

```env
# Database (Neon)
DATABASE_URL="postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx
CLERK_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Stripe
STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_PRO_PRICE_ID=price_xxx
STRIPE_PREMIUM_PRICE_ID=price_xxx

# OpenAI API (for script generation)
OPENAI_API_KEY=sk-xxx

# ElevenLabs API (for voice generation)
ELEVENLABS_API_KEY=xxx

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed the database with templates
npm run db:seed
```

### 4. Stripe Setup

1. Create products and prices in your Stripe dashboard
2. Add the price IDs to your environment variables
3. Set up webhook endpoint: `/api/webhooks/stripe`
4. Add webhook events: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_succeeded`, `invoice.payment_failed`

### 5. Clerk Setup

1. Create a Clerk application
2. Configure sign-in/sign-up pages
3. Add your Clerk keys to environment variables

### 6. Run the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
src/
├── app/                    # Next.js 15 App Router
│   ├── api/               # API routes
│   │   ├── videos/        # Video generation endpoints
│   │   ├── stripe/        # Stripe integration
│   │   └── webhooks/      # Webhook handlers
│   ├── dashboard/         # User dashboard
│   ├── create/           # Video creation page
│   ├── pricing/          # Pricing page
│   ├── sign-in/          # Authentication pages
│   └── sign-up/
├── lib/                   # Utility functions
│   ├── db.ts             # Database client
│   ├── stripe.ts         # Stripe configuration
│   └── utils.ts          # Helper functions
└── middleware.ts          # Clerk middleware

prisma/
├── schema.prisma         # Database schema
└── seed.ts              # Database seeding
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Database Deployment

Ensure your Neon database is set up and accessible from your deployment environment.

### Webhook Configuration

After deployment, update your Stripe webhook endpoint URL to point to your production domain:
`https://your-domain.com/api/webhooks/stripe`

## Development Notes

### AI Integration Placeholders

The current implementation includes placeholder functions for:
- OpenAI script generation
- ElevenLabs voice synthesis
- Video/image generation and processing

To implement actual AI functionality, you'll need to integrate the respective APIs.

**Note**: This is a clone/demonstration project. The actual video generation functionality requires additional AI service integrations and processing capabilities not included in this basic implementation.
# facelessaivideos
