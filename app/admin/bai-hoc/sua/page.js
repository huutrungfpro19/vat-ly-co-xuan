'use client'
import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

function EditLessonForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const id = searchParams.get('id')
  const [form, setForm] = useState(null)

  useEffect(() => {
    const lessons = JSON.parse(localStorage.getItem('admin_lessons') || '[]')
    const lesson = lessons.find(l => l.id === id)
    if (lesson) setForm(lesson)
    else router.push('/admin/bai-hoc')
  }, [id, router])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const lessons = JSON.parse(localStorage.getItem('admin_lessons') || '[]')
    const idx = lessons.findIndex(l => l.id === id)
    if (idx !== -1) {
      lessons[idx] = { ...form, updatedAt: new Date().toISOString() }
      localStorage.setItem('admin_lessons', JSON.stringify(lessons))
    }
    router.push('/admin/bai-hoc')
  }

  if (!form) return <div className="text-navy-400">Đang tải...</div>

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <Link href="/admin/bai-hoc" className="text-sm text-navy-400 hover:text-primary-600 transition-colors">← Quay lại danh sách</Link>
        <h1 className="text-2xl font-bold text-navy-900 mt-2">Sửa bài học</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Tên bài học *</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">Ngày học</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">Buổi số</label>
              <input type="number" name="order" value={form.order} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <label className="block text-sm font-medium text-navy-700 mb-1.5">Link YouTube</label>
          <input type="url" name="videoUrl" value={form.videoUrl || ''} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800" placeholder="https://www.youtube.com/watch?v=..." />
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Ghi chú bài giảng</label>
            <textarea name="notes" value={form.notes || ''} onChange={handleChange} rows={6} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800 resize-y" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Bài tập về nhà</label>
            <textarea name="homework" value={form.homework || ''} onChange={handleChange} rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800 resize-y" />
          </div>
        </div>
        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 p-6">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" name="published" checked={form.published || false} onChange={handleChange} className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
            <span className="font-medium text-navy-900">Đăng bài</span>
          </label>
        </div>
        <div className="flex space-x-3">
          <button type="submit" className="btn-primary flex-1">💾 Cập nhật</button>
          <Link href="/admin/bai-hoc" className="btn-outline text-center">Hủy</Link>
        </div>
      </form>
    </div>
  )
}

export default function EditLessonPage() {
  return (
    <Suspense fallback={<div className="text-navy-400">Đang tải...</div>}>
      <EditLessonForm />
    </Suspense>
  )
}
