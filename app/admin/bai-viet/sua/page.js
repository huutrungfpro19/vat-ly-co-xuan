'use client'
import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

function EditPostForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const id = searchParams.get('id')
  const [form, setForm] = useState(null)

  useEffect(() => {
    const posts = JSON.parse(localStorage.getItem('admin_posts') || '[]')
    const post = posts.find(p => p.id === id)
    if (post) setForm(post)
    else router.push('/admin/bai-viet')
  }, [id, router])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const posts = JSON.parse(localStorage.getItem('admin_posts') || '[]')
    const idx = posts.findIndex(p => p.id === id)
    if (idx !== -1) {
      posts[idx] = { ...form, updatedAt: new Date().toISOString() }
      localStorage.setItem('admin_posts', JSON.stringify(posts))
    }
    router.push('/admin/bai-viet')
  }

  if (!form) return <div className="text-navy-400">Đang tải...</div>

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <Link href="/admin/bai-viet" className="text-sm text-navy-400 hover:text-primary-600 transition-colors">← Quay lại danh sách</Link>
        <h1 className="text-2xl font-bold text-navy-900 mt-2">Sửa bài viết</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Tiêu đề *</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800 text-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Danh mục</label>
            <select name="category" value={form.category} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800">
              <option value="tin-tuc">📰 Tin tức</option>
              <option value="thong-bao">📢 Thông báo</option>
              <option value="kien-thuc">💡 Kiến thức</option>
              <option value="meo-hoc">🎯 Mẹo học tập</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Mô tả ngắn</label>
            <input type="text" name="excerpt" value={form.excerpt || ''} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800" />
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <label className="block text-sm font-medium text-navy-700 mb-1.5">Nội dung *</label>
          <textarea name="content" value={form.content} onChange={handleChange} required rows={15} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-navy-800 resize-y leading-relaxed" />
        </div>
        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 p-6">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" name="published" checked={form.published || false} onChange={handleChange} className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
            <span className="font-medium text-navy-900">Đăng bài</span>
          </label>
        </div>
        <div className="flex space-x-3">
          <button type="submit" className="btn-primary flex-1">💾 Cập nhật</button>
          <Link href="/admin/bai-viet" className="btn-outline text-center">Hủy</Link>
        </div>
      </form>
    </div>
  )
}

export default function EditPostPage() {
  return (
    <Suspense fallback={<div className="text-navy-400">Đang tải...</div>}>
      <EditPostForm />
    </Suspense>
  )
}
