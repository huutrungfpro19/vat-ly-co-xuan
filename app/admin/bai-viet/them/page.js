'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AddPost() {
  const router = useRouter()
  const [form, setForm] = useState({
    title: '',
    category: 'tin-tuc',
    excerpt: '',
    content: '',
    published: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const posts = JSON.parse(localStorage.getItem('admin_posts') || '[]')
    
    const newPost = {
      ...form,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    posts.push(newPost)
    localStorage.setItem('admin_posts', JSON.stringify(posts))
    router.push('/admin/bai-viet')
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <Link href="/admin/bai-viet" className="text-sm text-navy-400 hover:text-primary-600 transition-colors">← Quay lại danh sách</Link>
        <h1 className="text-2xl font-bold text-navy-900 mt-2">Viết bài mới</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Tiêu đề bài viết *</label>
            <input
              type="text" name="title" value={form.title} onChange={handleChange} required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800 text-lg"
              placeholder="Nhập tiêu đề bài viết..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Danh mục</label>
            <select
              name="category" value={form.category} onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
            >
              <option value="tin-tuc">📰 Tin tức</option>
              <option value="thong-bao">📢 Thông báo</option>
              <option value="kien-thuc">💡 Kiến thức</option>
              <option value="meo-hoc">🎯 Mẹo học tập</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Mô tả ngắn</label>
            <input
              type="text" name="excerpt" value={form.excerpt} onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
              placeholder="Tóm tắt ngắn gọn nội dung bài viết..."
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <label className="block text-sm font-medium text-navy-700 mb-1.5">Nội dung bài viết *</label>
          <textarea
            name="content" value={form.content} onChange={handleChange} required rows={15}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800 resize-y leading-relaxed"
            placeholder="Viết nội dung bài viết tại đây...&#10;&#10;Bạn có thể sử dụng:&#10;- Xuống dòng để tạo đoạn mới&#10;- Dấu ** để in đậm&#10;- Dấu * để in nghiêng"
          />
          <p className="text-xs text-navy-300 mt-2">Mẹo: Mỗi dòng trống sẽ tạo một đoạn văn mới khi hiển thị</p>
        </div>

        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 p-6">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox" name="published" checked={form.published} onChange={handleChange}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <div>
              <span className="font-medium text-navy-900">Đăng ngay lên trang web</span>
              <p className="text-xs text-navy-400">Bài viết sẽ hiển thị trên trang chủ ngay lập tức</p>
            </div>
          </label>
        </div>

        <div className="flex space-x-3">
          <button type="submit" className="btn-primary flex-1">
            💾 Lưu bài viết
          </button>
          <Link href="/admin/bai-viet" className="btn-outline text-center">
            Hủy
          </Link>
        </div>
      </form>
    </div>
  )
}
