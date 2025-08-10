import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
})

export const getStripe = () => {
  if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
    throw new Error('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set')
  }
  
  const stripePromise = import('@stripe/stripe-js').then((mod) =>
    mod.loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  )
  
  return stripePromise
}

export const pricingPlans = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for getting started',
    price: 9.99,
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
    credits: 50,
    costPerSecond: '$0.033',
    features: [
      '50 videos per month',
      'All video styles included',
      'Premium AI voices',
      'Unlimited storage',
      'No watermarks',
      'HD exports (1080p)',
      'Email support',
    ],
  },
  {
    id: 'daily',
    name: 'Daily',
    description: 'For regular content creators',
    price: 19.99,
    priceId: process.env.STRIPE_DAILY_PRICE_ID,
    credits: 100,
    costPerSecond: '$0.025',
    features: [
      '100 videos per month',
      'All premium features',
      'Priority generation (30s)',
      'Unlimited storage',
      'No watermarks',
      '4K exports included',
      'Priority support',
      'Custom backgrounds',
    ],
    popular: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For serious creators & agencies',
    price: 39.99,
    priceId: process.env.STRIPE_PRO_PRICE_ID,
    credits: 250,
    costPerSecond: '$0.020',
    features: [
      '250 videos per month',
      'All premium features',
      'Fastest generation (15s)',
      'Unlimited storage',
      'No watermarks',
      '4K exports included',
      '24/7 priority support',
      'API access',
      'White-label options',
    ],
  },
  {
    id: 'advance',
    name: 'Advance',
    description: 'For teams and enterprises',
    price: 79.99,
    priceId: process.env.STRIPE_ADVANCE_PRICE_ID,
    credits: 600,
    costPerSecond: '$0.017',
    features: [
      '600 videos per month',
      'All enterprise features',
      'Instant generation (10s)',
      'Unlimited storage',
      'No watermarks',
      '4K exports included',
      '24/7 dedicated support',
      'API access',
      'White-label options',
      'Custom integrations',
      'Team collaboration',
    ],
  },
]
