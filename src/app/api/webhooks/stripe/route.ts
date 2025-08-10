import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { stripe } from '@/lib/stripe'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const headersList = await headers()
  const signature = headersList.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (error) {
    console.error('Webhook signature verification failed:', error)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  console.log('Stripe event:', event.type)

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session

        if (session.mode === 'subscription') {
          const subscription = await stripe.subscriptions.retrieve(
            session.subscription as string
          )

          await handleSubscriptionCreated(subscription)
        }
        break
      }

      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionUpdated(subscription)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionCanceled(subscription)
        break
      }

      case 'invoice.payment_succeeded': {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const invoice = event.data.object as any
        if (invoice.subscription && typeof invoice.subscription === 'string') {
          const subscription = await stripe.subscriptions.retrieve(
            invoice.subscription
          )
          await handleSubscriptionUpdated(subscription)
        }
        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        console.log('Payment failed for invoice:', invoice.id)
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Error handling webhook:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function handleSubscriptionCreated(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string
  const subscriptionId = subscription.id

  // Find user by customer ID
  const user = await db.user.findFirst({
    where: { customerId }
  })

  if (!user) {
    console.error('User not found for customer:', customerId)
    return
  }

  // Determine subscription tier and credits based on price
  const priceId = subscription.items.data[0]?.price.id
  let tier = 'free'
  let creditsLimit = 10

  if (priceId === process.env.STRIPE_PRO_PRICE_ID) {
    tier = 'pro'
    creditsLimit = 100
  } else if (priceId === process.env.STRIPE_PREMIUM_PRICE_ID) {
    tier = 'premium'
    creditsLimit = 500
  }

  // Create subscription record
  await db.subscription.create({
    data: {
      userId: user.id,
      stripeSubscriptionId: subscriptionId,
      stripePriceId: priceId || '',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      stripeCurrentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
      stripeCustomerId: customerId,
      status: subscription.status,
    }
  })

  // Update user
  await db.user.update({
    where: { id: user.id },
    data: {
      subscriptionTier: tier,
      creditsLimit,
      creditsUsed: 0, // Reset credits on new subscription
    }
  })
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  const subscriptionId = subscription.id

  // Find subscription record
  const dbSubscription = await db.subscription.findUnique({
    where: { stripeSubscriptionId: subscriptionId },
    include: { user: true }
  })

  if (!dbSubscription) {
    console.error('Subscription not found:', subscriptionId)
    return
  }

  // Update subscription record
  await db.subscription.update({
    where: { id: dbSubscription.id },
    data: {
      status: subscription.status,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      stripeCurrentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
    }
  })

  // Update user if subscription is active
  if (subscription.status === 'active') {
    const priceId = subscription.items.data[0]?.price.id
    let tier = 'free'
    let creditsLimit = 10

    if (priceId === process.env.STRIPE_PRO_PRICE_ID) {
      tier = 'pro'
      creditsLimit = 100
    } else if (priceId === process.env.STRIPE_PREMIUM_PRICE_ID) {
      tier = 'premium'
      creditsLimit = 500
    }

    await db.user.update({
      where: { id: dbSubscription.userId },
      data: {
        subscriptionTier: tier,
        creditsLimit,
      }
    })
  }
}

async function handleSubscriptionCanceled(subscription: Stripe.Subscription) {
  const subscriptionId = subscription.id

  // Find subscription record
  const dbSubscription = await db.subscription.findUnique({
    where: { stripeSubscriptionId: subscriptionId },
    include: { user: true }
  })

  if (!dbSubscription) {
    console.error('Subscription not found:', subscriptionId)
    return
  }

  // Update subscription record
  await db.subscription.update({
    where: { id: dbSubscription.id },
    data: {
      status: subscription.status,
    }
  })

  // Revert user to free tier
  await db.user.update({
    where: { id: dbSubscription.userId },
    data: {
      subscriptionTier: 'free',
      creditsLimit: 10,
    }
  })
}
