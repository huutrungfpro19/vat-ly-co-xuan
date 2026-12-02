'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '#features', label: 'Phương pháp' },
    { href: '#courses', label: 'Khóa học' },
    { href: '#leaderboard', label: 'Bảng xếp hạng' },
    { href: '#about', label: 'Giới thiệu' },
    { href: '#testimonials', label: 'Nhận xét' },
  ]

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">VL</span>
            </div>
            <span className="font-bold text-xl text-navy-900">Cô Xuân</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-navy-500 hover:text-primary-600 transition-colors font-medium text-sm">
                {link.label}
              </a>
            ))}
            <Link href="/login" className="bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm py-2 px-5 rounded-lg transition-all shadow-sm hover:shadow-md">
              Đăng nhập
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-navy-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-2 space-y-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block py-2 text-navy-600 hover:text-primary-600">
                {link.label}
              </a>
            ))}
            <Link href="/login" className="block py-2 text-primary-600 font-semibold">
              Đăng nhập
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
