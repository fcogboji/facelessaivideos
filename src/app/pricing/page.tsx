'use client'

import Link from 'next/link'
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs'
import { Check } from 'lucide-react'
import { pricingPlans } from '@/lib/pricing'
import { useState } from 'react'

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
     

      {/* Pricing Section */}
      <main className="container mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white mb-4">
            Choose Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Plan
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Start creating viral videos today. Upgrade or downgrade at any time.
          </p>

          {/* Billing Toggle */}
          <div className="mt-8 flex items-center justify-center">
            <div className="inline-flex p-1 rounded-full bg-gray-800/70 border border-gray-700">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  billingCycle === 'yearly'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Yearly
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => {
            const isYearly = billingCycle === 'yearly'
            const displayedPrice = isYearly ? (plan.price * 12) : plan.price

            return (
              <div
                key={plan.id}
                className={`bg-gray-800 rounded-lg p-8 relative ${
                  index === 1 ? 'ring-2 ring-purple-500 scale-105' : ''
                }`}
              >
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 mb-4">{plan.description}</p>
                  <div className="text-4xl font-bold text-white mb-2">
                    ${displayedPrice.toFixed(2)}
                    <span className="text-lg font-normal text-gray-400">/{isYearly ? 'year' : 'month'}</span>
                  </div>
                  <p className="text-purple-400 font-semibold">{plan.credits} credits/month</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <SignedOut>
                  <SignUpButton mode="modal">
                    <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                      index === 1
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
                        : 'bg-gray-700 hover:bg-gray-600 text-white'
                    }`}>
                      Get Started
                    </button>
                  </SignUpButton>
                </SignedOut>
                
                <SignedIn>
                  <Link
                    href={`/dashboard?upgrade=${plan.id}`}
                    className={`block w-full py-3 rounded-lg font-semibold text-center transition-colors ${
                      index === 1
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
                        : 'bg-gray-700 hover:bg-gray-600 text-white'
                    }`}
                  >
                    {plan.price === 0 ? 'Current Plan' : 'Upgrade'}
                  </Link>
                </SignedIn>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">
            All plans include access to our AI video generation tools and community support.
          </p>
          <p className="text-gray-400">
            Questions? <Link href="#" className="text-purple-400 hover:text-purple-300">Contact our support team</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
