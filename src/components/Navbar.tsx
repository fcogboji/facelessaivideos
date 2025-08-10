'use client'

import Link from 'next/link'
import { useState } from 'react'
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import { Video, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="relative bg-gradient-to-r from-purple-900/95 to-blue-900/95 backdrop-blur-sm border-b border-purple-500/30">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="./">
                <div className="flex items-center space-x-2">
            <Video className="h-8 w-8 text-purple-400" />
            <span className="text-2xl font-bold text-white">FacelessVideos.AI</span>
          </div>
          </Link>
        

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link href="/pricing" className="text-white hover:text-purple-300 transition-colors">
              Pricing
            </Link>
            <Link href="#" className="text-white hover:text-purple-300 transition-colors">
              Blog
            </Link>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="text-white hover:text-purple-300 transition-colors">Sign in</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                  Get Started
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                Dashboard
              </Link>
              <UserButton />
            </SignedIn>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-white hover:text-purple-300 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="py-4 space-y-4 border-t border-purple-500/30">
            <Link 
              href="/pricing" 
              className="block text-white hover:text-purple-300 transition-colors py-2"
              onClick={closeMenu}
            >
              Pricing
            </Link>
            <Link 
              href="#" 
              className="block text-white hover:text-purple-300 transition-colors py-2"
              onClick={closeMenu}
            >
              Blog
            </Link>
            
            <SignedOut>
              <div className="space-y-3 pt-4 border-t border-purple-500/30">
                <SignInButton mode="modal">
                  <button 
                    className="w-full text-left text-white hover:text-purple-300 transition-colors py-2"
                    onClick={closeMenu}
                  >
                    Sign in
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button 
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition-colors"
                    onClick={closeMenu}
                  >
                    Get Started
                  </button>
                </SignUpButton>
              </div>
            </SignedOut>
            
            <SignedIn>
              <div className="space-y-3 pt-4 border-t border-purple-500/30">
                <Link 
                  href="/dashboard" 
                  className="block w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition-colors text-center"
                  onClick={closeMenu}
                >
                  Dashboard
                </Link>
                <div className="flex justify-center">
                  <UserButton />
                </div>
              </div>
            </SignedIn>
          </nav>
        </div>
      </div>
    </header>
  )
}
