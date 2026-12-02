'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '../lib/auth'
import { useState } from 'react'

export default function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)

  const mainMenu = [
    { href: '/hoc-tap', label: 'Trang chủ', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" /></svg>
    )},
    { href: '/hoc-tap/bai-hoc', label: 'Học trực tuyến', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
    )},
    { href: '/bang-diem', label: 'Bảng điểm', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
    )},
    { href: '/hoc-phi', label: 'Học phí', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
    )},
  ]

  const moreMenu = [
    { href: '/thong-tin', label: 'Thông tin cá nhân', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
    )},
  ]

  const isActive = (href) => {
    if (href === '/hoc-tap') return pathname === '/hoc-tap'
    return pathname === href || pathname.startsWith(href + '/')
  }

  const NavLink = ({ item }) => (
    <Link
      href={item.href}
      onClick={() => setMobileOpen(false)}
      className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-150 ${
        isActive(item.href)
          ? 'bg-primary-600 text-white shadow-sm'
          : 'text-navy-600 hover:bg-gray-100'
      }`}
    >
      <span className={isActive(item.href) ? 'text-white' : 'text-navy-400'}>{item.icon}</span>
      <span>{item.label}</span>
    </Link>
  )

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

      {/* Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/30 z-40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-60 bg-white border-r border-gray-100 z-40 transform transition-transform duration-200 ease-in-out ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col`}>
        {/* Logo */}
        <div className="px-5 pt-5 pb-3">
          <Link href="/" className="flex items-center space-x-2.5">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">VL</span>
            </div>
            <div>
              <div className="font-bold text-[15px] text-primary-700 leading-tight">CÔ XUÂN</div>
              <div className="text-[10px] text-primary-400 font-medium tracking-wide">VẬT LÝ · CHẤT LƯỢNG</div>
            </div>
          </Link>
        </div>

        {/* Section label */}
        <div className="px-5 pt-4 pb-1.5">
          <span className="text-[11px] font-semibold text-navy-300 uppercase tracking-wider">Của em</span>
        </div>

        {/* Main Nav */}
        <nav className="px-3 space-y-0.5 flex-1">
          {mainMenu.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}

          {/* More section */}
          <button
            onClick={() => setMoreOpen(!moreOpen)}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-[14px] font-medium text-navy-600 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
              <span>Mục khác</span>
            </div>
            <svg className={`w-4 h-4 text-navy-400 transition-transform ${moreOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </button>
          {moreOpen && (
            <div className="pl-2 space-y-0.5">
              {moreMenu.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          )}
        </nav>

        {/* User + Logout */}
        <div className="p-3 border-t border-gray-100">
          <div className="flex items-center px-3 py-2.5">
            <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-primary-700 font-bold text-sm">
                {user?.name?.split(' ').pop()?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-navy-800 truncate">{user?.name || 'Học sinh'}</p>
              <p className="text-[11px] text-navy-400">Học sinh</p>
            </div>
            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-navy-400 hover:bg-red-50 hover:text-red-500 transition-colors"
              title="Đăng xuất"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
