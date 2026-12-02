'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ lessons: 0, posts: 0, students: 0 })

  useEffect(() => {
    const lessons = JSON.parse(localStorage.getItem('admin_lessons') || '[]')
    const posts = JSON.parse(localStorage.getItem('admin_posts') || '[]')
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    setStats({
      lessons: lessons.length,
      posts: posts.length,
      students: users.filter(u => u.role !== 'admin').length
    })
  }, [])

  const statCards = [
    { label: 'Bài học', value: stats.lessons, icon: '📚', color: 'bg-primary-50 text-primary-700', href: '/admin/bai-hoc' },
    { label: 'Bài viết', value: stats.posts, icon: '✍️', color: 'bg-accent-50 text-accent-700', href: '/admin/bai-viet' },
    { label: 'Học sinh', value: stats.students, icon: '👩‍🎓', color: 'bg-blue-50 text-blue-700', href: '/admin/hoc-sinh' },
  ]

  const quickActions = [
    { label: 'Thêm bài học mới', icon: '➕📚', href: '/admin/bai-hoc/them', desc: 'Upload video, tài liệu và bài tập' },
    { label: 'Viết bài mới', icon: '➕✍️', href: '/admin/bai-viet/them', desc: 'Đăng tin tức, thông báo lên trang web' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
        <p className="text-navy-400 mt-1">Xin chào! Đây là tổng quan trang quản trị.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {statCards.map((s) => (
          <Link key={s.label} href={s.href} className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-navy-400">{s.label}</p>
                <p className="text-3xl font-bold text-navy-900 mt-1">{s.value}</p>
              </div>
              <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center text-xl`}>
                {s.icon}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <h2 className="text-lg font-bold text-navy-900 mb-4">Thao tác nhanh</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {quickActions.map((a) => (
          <Link key={a.label} href={a.href} className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all group">
            <div className="flex items-center space-x-4">
              <div className="text-2xl">{a.icon}</div>
              <div>
                <p className="font-semibold text-navy-900 group-hover:text-primary-700 transition-colors">{a.label}</p>
                <p className="text-sm text-navy-400">{a.desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Info box */}
      <div className="bg-primary-50 border border-primary-100 rounded-xl p-5">
        <h3 className="font-semibold text-primary-800 mb-2">💡 Hướng dẫn</h3>
        <ul className="text-sm text-primary-700 space-y-1">
          <li>• <strong>Bài học</strong>: Thêm buổi học mới với video YouTube, ghi chú và bài tập</li>
          <li>• <strong>Bài viết</strong>: Viết tin tức, thông báo hiển thị trên trang chủ</li>
          <li>• <strong>Học sinh</strong>: Xem danh sách và thông tin học sinh đã đăng ký</li>
          <li>• Đăng nhập admin: <code className="bg-primary-100 px-1.5 py-0.5 rounded text-xs">coxuan@gmail.com</code> / <code className="bg-primary-100 px-1.5 py-0.5 rounded text-xs">coxuan123</code></li>
        </ul>
      </div>
    </div>
  )
}
