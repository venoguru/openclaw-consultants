'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold text-primary-600">
                OpenClaw<span className="text-secondary-600">Consultants</span>
              </span>
            </div>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-8">
                <a href="/" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Home</a>
                <a href="/consulting" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Consulting</a>
                <a href="/automation" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Automation</a>
                <a href="/training" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Training</a>
                <a href="#contact" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">Contact</a>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <a href="#contact" className="btn-primary">
              Book Discovery Call
            </a>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <a href="/" className="text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md text-base font-medium">Home</a>
            <a href="/consulting" className="text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md text-base font-medium">Consulting</a>
            <a href="/automation" className="text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md text-base font-medium">Automation</a>
            <a href="/training" className="text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md text-base font-medium">Training</a>
            <a href="#contact" className="text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md text-base font-medium">Contact</a>
            <a href="#contact" className="btn-primary w-full text-center mt-4">
              Book Discovery Call
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}