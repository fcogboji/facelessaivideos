import Link from 'next/link'
import { Video, Mail, Twitter, Instagram, Linkedin, Github, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-r from-purple-900 to-blue-900 border-t border-purple-500/30">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Video className="h-8 w-8 text-purple-400" />
              <span className="text-xl font-bold text-white">FacelessVideos.AI</span>
            </div>
            <p className="text-gray-300 mb-4 text-sm">
              Create professional faceless videos for YouTube and TikTok with AI. 
              Better quality, lower prices, faster generation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/pricing" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/features" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/templates" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  Video Templates
                </Link>
              </li>
              <li>
                <Link href="/api" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  API
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/press" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  Press
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/status" className="text-gray-300 hover:text-purple-300 transition-colors text-sm">
                  System Status
                </Link>
              </li>
              <li>
                <a href="mailto:support@facelessvideos.ai" className="text-gray-300 hover:text-purple-300 transition-colors text-sm flex items-center space-x-1">
                  <Mail className="h-4 w-4" />
                  <span>Email Support</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-purple-500/30 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>© {currentYear} FacelessVideos.AI. All rights reserved.</span>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-purple-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-purple-300 transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-purple-300 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
          
          {/* Made with Love */}
          <div className="text-center mt-6">
            <p className="text-gray-400 text-sm flex items-center justify-center space-x-1">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span>for content creators worldwide</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
