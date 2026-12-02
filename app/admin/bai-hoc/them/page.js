'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AddLesson() {
  const router = useRouter()
  const [form, setForm] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    order: '',
    videoUrl: '',
    notes: '',
    homework: '',
    published: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const lessons = JSON.parse(localStorage.getItem('admin_lessons') || '[]')
    
    const newLesson = {
      ...form,
      id: Date.now().toString(),
      order: parseInt(form.order) || lessons.length + 1,
      createdAt: new Date().toISOString()
    }

    lessons.push(newLesson)
    localStorage.setItem('admin_lessons', JSON.stringify(lessons))
    router.push('/admin/bai-hoc')
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <Link href="/admin/bai-hoc" className="text-sm text-navy-400 hover:text-primary-600 transition-colors">← Quay lại danh sách</Link>
        <h1 className="text-2xl font-bold text-navy-900 mt-2">Thêm bài học mới</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <h2 className="font-semibold text-navy-900 text-lg">Thông tin cơ bản</h2>
          
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Tên bài học *</label>
            <input
              type="text" name="title" value={form.title} onChange={handleChange} required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
              placeholder="VD: Chương 1 - Động lực học chất điểm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">Ngày học</label>
              <input
                type="date" name="date" value={form.date} onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">Buổi số</label>
              <input
                type="number" name="order" value={form.order} onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
                placeholder="VD: 1"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <h2 className="font-semibold text-navy-900 text-lg">🎬 Video bài giảng</h2>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Link YouTube</label>
            <input
              type="url" name="videoUrl" value={form.videoUrl} onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
              placeholder="https://www.youtube.com/watch?v=..."
            />
            <p className="text-xs text-navy-300 mt-1.5">Dán link video YouTube bài giảng tại đây</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <h2 className="font-semibold text-navy-900 text-lg">📝 Nội dung</h2>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Ghi chú bài giảng</label>
            <textarea
              name="notes" value={form.notes} onChange={handleChange} rows={6}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800 resize-y"
              placeholder="Nội dung chính của bài học, công thức, kiến thức trọng tâm..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Bài tập về nhà</label>
            <textarea
              name="homework" value={form.homework} onChange={handleChange} rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800 resize-y"
              placeholder="Bài tập cho học sinh làm ở nhà..."
            />
          </div>
        </div>

        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 p-6">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox" name="published" checked={form.published} onChange={handleChange}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <div>
              <span className="font-medium text-navy-900">Đăng ngay</span>
              <p className="text-xs text-navy-400">Học sinh sẽ thấy bài học này ngay lập tức</p>
            </div>
          </label>
        </div>

        <div className="flex space-x-3">
          <button type="submit" className="btn-primary flex-1">
            💾 Lưu bài học
          </button>
          <Link href="/admin/bai-hoc" className="btn-outline text-center">
            Hủy
          </Link>
        </div>
      </form>
    </div>
  )
}
