'use client'
import { useAuth } from '../lib/auth'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Dashboard() {
  const { user } = useAuth()
  const [lessons, setLessons] = useState([])
  const [posts, setPosts] = useState([])
  const today = new Date()
  const dayNames = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7']

  useEffect(() => {
    const ls = JSON.parse(localStorage.getItem('admin_lessons') || '[]').filter(l => l.published)
    setLessons(ls.sort((a,b) => (b.order||0) - (a.order||0)))
    const ps = JSON.parse(localStorage.getItem('admin_posts') || '[]').filter(p => p.published)
    setPosts(ps.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3))
  }, [])

  const latestLesson = lessons[0]

  const quickLinks = [
    { label: 'Bảng điểm', href: '/bang-diem', icon: '📊', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
    { label: 'Học phí', href: '/hoc-phi', icon: '💳', color: 'bg-amber-50 text-amber-600 border-amber-200' },
    { label: 'Thông tin', href: '/thong-tin', icon: '👤', color: 'bg-blue-50 text-blue-600 border-blue-200' },
  ]

  return (
    <div className="max-w-4xl">
      {/* Date + greeting */}
      <div className="text-sm text-navy-400 mb-1">
        {dayNames[today.getDay()]}, {today.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-navy-900 mb-6">
        Xin chào, {user?.name || 'bạn'}!
      </h1>

      {/* Quick links */}
      <div className="flex flex-wrap gap-2.5 mb-8">
        {quickLinks.map((q, i) => (
          <Link key={i} href={q.href} className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full border text-sm font-medium transition-all hover:shadow-sm ${q.color}`}>
            <span>{q.icon}</span>
            <span>{q.label}</span>
          </Link>
        ))}
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            </div>
            <div>
              <div className="text-xl font-bold text-navy-900">{lessons.length}</div>
              <div className="text-xs text-navy-400">Buổi học</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
            </div>
            <div>
              <div className="text-xl font-bold text-navy-900">8.5</div>
              <div className="text-xs text-navy-400">TB điểm</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <div className="text-xl font-bold text-navy-900">89%</div>
              <div className="text-xs text-navy-400">Hoàn thành</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <div>
              <div className="text-xl font-bold text-navy-900">#3</div>
              <div className="text-xs text-navy-400">Xếp hạng</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dặn dò bài tập (like WinEdu) */}
      {latestLesson && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
          <div className="flex items-start space-x-3 mb-3">
            <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            </div>
            <div>
              <h3 className="font-semibold text-navy-900 text-sm">Dặn dò bài tập về nhà</h3>
              <p className="text-xs text-navy-400 mt-0.5">Từ buổi gần nhất</p>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 ml-11">
            <p className="font-medium text-primary-700 text-sm mb-1">{latestLesson.title}</p>
            {latestLesson.homework ? (
              <p className="text-sm text-navy-600 whitespace-pre-line">{latestLesson.homework}</p>
            ) : (
              <p className="text-sm text-navy-400 italic">Không có bài tập</p>
            )}
          </div>
        </div>
      )}

      {/* Tin nhắn mới (like WinEdu notifications) */}
      {posts.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6">
          <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-sm">Tin nhắn mới</h3>
              {posts.length > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{posts.length}</span>
              )}
            </div>
          </div>
          <div className="divide-y divide-gray-50">
            {posts.map((post) => (
              <div key={post.id} className="px-5 py-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    post.category === 'thong-bao' ? 'bg-orange-50' : post.category === 'meo-hoc' ? 'bg-green-50' : 'bg-blue-50'
                  }`}>
                    <span className="text-sm">
                      {post.category === 'thong-bao' ? '📢' : post.category === 'meo-hoc' ? '💡' : '📰'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-navy-900 text-sm">{post.title}</h4>
                    <p className="text-xs text-navy-400 mt-0.5 line-clamp-2">{post.excerpt || post.content?.slice(0, 80)}</p>
                    <p className="text-[11px] text-navy-300 mt-1.5">
                      {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Buổi học gần đây */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-semibold text-navy-900 text-sm flex items-center space-x-2">
            <span>📚</span>
            <span>Buổi học gần đây</span>
          </h3>
          <Link href="/hoc-tap/bai-hoc" className="text-xs text-primary-600 font-medium hover:text-primary-700">
            Xem tất cả →
          </Link>
        </div>
        <div className="divide-y divide-gray-50">
          {lessons.slice(0, 5).map((lesson, i) => (
            <Link key={lesson.id} href={`/hoc-tap/buoi/${lesson.id}`} className="flex items-center px-5 py-3.5 hover:bg-gray-50/50 transition-colors">
              <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-primary-700 font-bold text-xs">{lesson.order || i+1}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-navy-900 text-sm truncate">{lesson.title}</h4>
                <p className="text-xs text-navy-400">{lesson.date}</p>
              </div>
              {lesson.videoUrl && (
                <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full font-medium mr-2">Video</span>
              )}
              <svg className="w-4 h-4 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
