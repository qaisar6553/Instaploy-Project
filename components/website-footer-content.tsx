"use client"

import { X } from "lucide-react"

interface WebsiteFooterContentProps {
  title: string
  onClose: () => void
}

export function WebsiteFooterContent({ title, onClose }: WebsiteFooterContentProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-2xl max-h-[80vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl flex-shrink-0">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Footer Content */}
      <div className="p-8">
        <footer className="bg-gray-50 py-6 sm:py-8 border-t border-gray-200 rounded-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 sm:space-y-6 md:space-y-0">
              {/* Company Info & Social Media */}
              <div className="flex flex-col md:flex-row items-center space-y-3 sm:space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="h-6 sm:h-8">
                    <img src="/instaploy-logo.png" alt="Instaploy Logo" className="h-full w-auto" />
                  </div>
                </div>

                {/* Social Media Icons */}
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <a
                    href="https://twitter.com/instaploy"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    aria-label="Follow us on X (Twitter)"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com/instaploy"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    aria-label="Follow us on Facebook"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com/instaploy"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    aria-label="Follow us on Instagram"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297-.897-.875-1.387-2.026-1.387-3.323s.49-2.448 1.297-3.323c.875-.897 2.026-1.387 3.323-1.387s2.448.49 3.323 1.297c.897.875 1.387 2.026 1.387 3.323s-.49 2.448-1.297 3.323c-.875.897-2.026 1.387-3.323 1.387zM7.718 0c-1.297 0-2.448-.49-3.323-1.297-.897-.875-1.387-2.026-1.387-3.323s.49-2.448 1.297-3.323c.875-.897 2.026-1.387 3.323-1.387s2.448.49 3.323 1.297c.897.875 1.387 2.026 1.387 3.323s-.49 2.448-1.297 3.323c-.875.897-2.026 1.387-3.323 1.387z" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com/company/instaploy"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    aria-label="Follow us on LinkedIn"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Legal Links */}
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 lg:space-x-6 text-sm">
                <a href="/terms" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Terms of Service
                </a>
                <a href="/privacy" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Privacy Policy
                </a>
                <a href="/signin" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Sign In
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-gray-200 text-center">
              <p className="text-gray-600 text-sm">&copy; 2025 Instaploy Inc. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
