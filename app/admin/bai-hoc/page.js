'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminLessons() {
  const [lessons, setLessons] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('admin_lessons') || '[]')
    setLessons(data.sort((a, b) => b.order - a.order))
  }, [])

  const deleteLesson = (id) => {
    if (!confirm('Xác nhận xóa bài học này?')) return
    const updated = lessons.filter(l => l.id !== id)
    setLessons(updated)
    localStorage.setItem('admin_lessons', JSON.stringify(updated))
  }

  const togglePublish = (id) => {
    const updated = lessons.map(l => l.id === id ? { ...l, published: !l.published } : l)
    setLessons(updated)
    localStorage.setItem('admin_lessons', JSON.stringify(updated))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">📚 Quản lý bài học</h1>
          <p className="text-navy-400 mt-1">{lessons.length} bài học</p>
        </div>
        <Link href="/admin/bai-hoc/them" className="btn-primary flex items-center space-x-2">
          <span>+</span>
          <span>Thêm bài học</span>
        </Link>
      </div>

      {lessons.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Chưa có bài học nào</h3>
          <p className="text-navy-400 mb-6">Bắt đầu thêm bài học đầu tiên cho học sinh</p>
          <Link href="/admin/bai-hoc/them" className="btn-primary inline-block">Thêm bài học mới</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="bg-white rounded-xl border border-gray-100 p-5 flex items-center justify-between hover:shadow-sm transition-shadow">
              <div className="flex items-center space-x-4 flex-1 min-w-0">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-700 font-bold text-sm flex-shrink-0">
                  {lesson.order}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-navy-900 truncate">{lesson.title}</h3>
                  <div className="flex items-center space-x-3 text-sm text-navy-400 mt-0.5">
                    <span>📅 {lesson.date}</span>
                    {lesson.videoUrl && <span>🎬 Có video</span>}
                    {lesson.homework && <span>📝 Có bài tập</span>}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => togglePublish(lesson.id)}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                    lesson.published
                      ? 'bg-green-50 text-green-700 hover:bg-green-100'
                      : 'bg-gray-100 text-navy-400 hover:bg-gray-200'
                  }`}
                >
                  {lesson.published ? '✅ Đã đăng' : '📋 Nháp'}
                </button>
                <Link
                  href={`/admin/bai-hoc/sua?id=${lesson.id}`}
                  className="text-sm px-3 py-1.5 rounded-lg text-primary-600 hover:bg-primary-50 transition-colors"
                >
                  Sửa
                </Link>
                <button
                  onClick={() => deleteLesson(lesson.id)}
                  className="text-sm px-3 py-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
