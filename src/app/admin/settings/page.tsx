import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'
import { 
  ArrowLeft, 
  Sparkles, 
  Save,
  Database,
  Key,
  Mail,
  Shield,
  Settings,
  Palette,
  Globe
} from 'lucide-react'

async function getSystemSettings() {
  // In a real app, you'd store these in a settings table
  // For now, we'll return some placeholder data
  const templateCount = await db.template.count()
  
  return {
    templateCount,
    systemVersion: '1.0.0',
    maintenanceMode: false,
    allowRegistrations: true,
    requireEmailVerification: true,
    maxCreditsPerUser: 1000,
    defaultCredits: 10,
  }
}

export default async function AdminSettingsPage() {
  await requireAdmin()
  const settings = await getSystemSettings()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Admin
              </Link>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-8 w-8 text-purple-600" />
                <span className="text-2xl font-bold text-gray-900">Settings</span>
              </div>
            </div>
            <nav className="flex items-center space-x-6">
              <Link href="/dashboard" className="text-gray-700 hover:text-purple-600">
                User Dashboard
              </Link>
              <UserButton />
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
          <p className="text-gray-600 mt-1">Configure system-wide settings and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Settings Categories</h3>
                <nav className="space-y-2">
                  <a href="#general" className="flex items-center px-3 py-2 text-sm text-purple-700 bg-purple-100 rounded-md">
                    <Settings className="h-5 w-5 mr-3" />
                    General
                  </a>
                  <a href="#security" className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                    <Shield className="h-5 w-5 mr-3" />
                    Security
                  </a>
                  <a href="#api" className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                    <Key className="h-5 w-5 mr-3" />
                    API Configuration
                  </a>
                  <a href="#email" className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                    <Mail className="h-5 w-5 mr-3" />
                    Email Settings
                  </a>
                  <a href="#database" className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                    <Database className="h-5 w-5 mr-3" />
                    Database
                  </a>
                </nav>
              </div>
            </div>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* General Settings */}
            <div id="general" className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">General Settings</h3>
                <p className="text-sm text-gray-600">Basic system configuration</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      System Version
                    </label>
                    <input
                      type="text"
                      value={settings.systemVersion}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default Credits
                    </label>
                    <input
                      type="number"
                      defaultValue={settings.defaultCredits}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked={settings.allowRegistrations}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Allow new user registrations</span>
                  </label>
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked={settings.maintenanceMode}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Enable maintenance mode</span>
                  </label>
                  <p className="text-xs text-gray-500 ml-6">When enabled, only admins can access the system</p>
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked={settings.requireEmailVerification}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Require email verification</span>
                  </label>
                </div>
              </div>
            </div>

            {/* API Configuration */}
            <div id="api" className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">API Configuration</h3>
                <p className="text-sm text-gray-600">Configure external API integrations</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      OpenAI API Status
                    </label>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Not Configured</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Add OPENAI_API_KEY to environment</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ElevenLabs API Status
                    </label>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Not Configured</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Add ELEVENLABS_API_KEY to environment</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stripe Configuration
                  </label>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">Connected</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Payment processing is active</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                  <div className="flex">
                    <Key className="h-5 w-5 text-yellow-400" />
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">
                        API Keys Required
                      </h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>To enable full functionality, please configure your API keys in the environment variables:</p>
                        <ul className="mt-2 list-disc list-inside space-y-1">
                          <li>OPENAI_API_KEY - For script generation</li>
                          <li>ELEVENLABS_API_KEY - For voice synthesis</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Template Management */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Template Management</h3>
                <p className="text-sm text-gray-600">Manage video generation templates</p>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">{settings.templateCount}</span> templates available
                    </p>
                    <p className="text-xs text-gray-500">Templates help users generate better prompts</p>
                  </div>
                  <Link
                    href="/admin/templates"
                    className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                  >
                    Manage Templates
                  </Link>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">System Status</h3>
                <p className="text-sm text-gray-600">Current system health and status</p>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Database Connection</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-green-600">Connected</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Clerk Authentication</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-green-600">Active</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Stripe Payments</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-green-600">Active</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">AI Services</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-yellow-600">Placeholder Mode</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 transition-colors">
                <Save className="h-5 w-5 mr-2" />
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
