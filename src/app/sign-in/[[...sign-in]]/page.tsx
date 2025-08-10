import { SignIn } from '@clerk/nextjs'
import Link from 'next/link'
import { Sparkles } from 'lucide-react'

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex flex-col items-center justify-center p-4">
      <div className="mb-8">
        <Link href="/" className="flex items-center space-x-2">
          <Sparkles className="h-8 w-8 text-purple-400" />
          <span className="text-2xl font-bold text-white">StoryShort AI</span>
        </Link>
      </div>
      <SignIn />
    </div>
  )
}
