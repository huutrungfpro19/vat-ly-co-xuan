'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '../../lib/auth'
import { useState } from 'react'

export default function AdminSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const menuItems = [
    { href: '/admin', label: 'Dashboard', icon: '📊', exact: true },
    { href: '/admin/bai-hoc', label: 'Quản lý bài học', icon: '📚' },
    { href: '/admin/bai-viet', label: 'Bài viết / Tin tức', icon: '✍️' },
    { href: '/admin/hoc-sinh', label: 'Quản lý học sinh', icon: '👩‍🎓' },
  ]

  const isActive = (item) => {
    if (item.exact) return pathname === item.href
    return pathname === item.href || pathname.startsWith(item.href + '/')
  }

  return (
    <>
      {/* Mobile toggle */}
      <button 
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-white border border-gray-200 rounded-lg p-2 shadow-sm"
      >
        <svg className="w-6 h-6 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {mobileOpen 
            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          }
        </svg>
      </button>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/30 z-40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
      )}

      <aside className={`fixed top-0 left-0 h-full w-64 bg-navy-950 z-40 transform transition-transform duration-200 ease-in-out ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-5 border-b border-navy-800">
            <Link href="/admin" className="flex items-center space-x-2">
              <div className="w-9 h-9 bg-gradient-to-br from-accent-400 to-accent-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">VL</span>
              </div>
              <div>
                <span className="font-bold text-lg text-white block leading-tight">Admin Panel</span>
                <span className="text-xs text-navy-400">Cô Xuân</span>
              </div>
            </Link>
          </div>

          {/* User info */}
          <div className="px-5 py-4 border-b border-navy-800">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent-500/20 rounded-full flex items-center justify-center">
                <span className="text-accent-400 font-semibold text-sm">👩‍🏫</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user?.name || 'Admin'}</p>
                <p className="text-xs text-navy-400 truncate">Quản trị viên</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item)
                    ? 'bg-accent-500/15 text-accent-400'
                    : 'text-navy-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Bottom */}
          <div className="p-3 border-t border-navy-800 space-y-1">
            <Link
              href="/"
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-navy-400 hover:bg-navy-800 hover:text-white transition-colors"
            >
              <span className="text-lg">🌐</span>
              <span>Xem trang web</span>
            </Link>
            <button
              onClick={logout}
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-navy-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
            >
              <span className="text-lg">🚪</span>
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
