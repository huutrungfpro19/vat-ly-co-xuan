'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function BaiHocPage() {
  const [lessons, setLessons] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const ls = JSON.parse(localStorage.getItem('admin_lessons') || '[]').filter(l => l.published)
    setLessons(ls.sort((a,b) => (b.order||0) - (a.order||0)))
  }, [])

  const filtered = lessons.filter(l =>
    l.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Học trực tuyến</h1>
        <div className="text-sm text-navy-400">{lessons.length} buổi học</div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        <input
          type="text"
          placeholder="Tìm bài học..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      {/* Lessons list */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-navy-400 text-sm">
            Không tìm thấy bài học nào
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filtered.map((lesson, i) => (
              <Link key={lesson.id} href={`/hoc-tap/buoi/${lesson.id}`} className="flex items-center px-5 py-4 hover:bg-gray-50/50 transition-colors">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-primary-700 font-bold text-sm">{lesson.order || i+1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-navy-900 text-sm truncate">{lesson.title}</h3>
                  <div className="flex items-center space-x-3 mt-1">
                    <span className="text-xs text-navy-400">{lesson.date}</span>
                    {lesson.homework && (
                      <span className="text-xs text-amber-600 flex items-center space-x-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        <span>Có BTVN</span>
                      </span>
                    )}
                  </div>
                </div>
                {lesson.videoUrl && (
                  <span className="text-xs bg-primary-50 text-primary-600 px-2.5 py-1 rounded-full font-medium mr-3">Video</span>
                )}
                <svg className="w-4 h-4 text-navy-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
