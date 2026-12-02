'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminPosts() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('admin_posts') || '[]')
    setPosts(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
  }, [])

  const deletePost = (id) => {
    if (!confirm('Xác nhận xóa bài viết này?')) return
    const updated = posts.filter(p => p.id !== id)
    setPosts(updated)
    localStorage.setItem('admin_posts', JSON.stringify(updated))
  }

  const togglePublish = (id) => {
    const updated = posts.map(p => p.id === id ? { ...p, published: !p.published } : p)
    setPosts(updated)
    localStorage.setItem('admin_posts', JSON.stringify(updated))
  }

  const categoryLabels = {
    'tin-tuc': '📰 Tin tức',
    'thong-bao': '📢 Thông báo',
    'kien-thuc': '💡 Kiến thức',
    'meo-hoc': '🎯 Mẹo học tập'
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">✍️ Bài viết / Tin tức</h1>
          <p className="text-navy-400 mt-1">{posts.length} bài viết</p>
        </div>
        <Link href="/admin/bai-viet/them" className="btn-primary flex items-center space-x-2">
          <span>+</span>
          <span>Viết bài mới</span>
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-4">📝</div>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Chưa có bài viết nào</h3>
          <p className="text-navy-400 mb-6">Viết bài đầu tiên để chia sẻ trên trang web</p>
          <Link href="/admin/bai-viet/them" className="btn-primary inline-block">Viết bài mới</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary-50 text-primary-700 font-medium">
                      {categoryLabels[post.category] || post.category}
                    </span>
                    <span className="text-xs text-navy-300">
                      {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                  <h3 className="font-semibold text-navy-900 truncate">{post.title}</h3>
                  <p className="text-sm text-navy-400 mt-1 line-clamp-2">{post.excerpt || post.content?.substring(0, 120)}</p>
                </div>
                <div className="flex items-center space-x-2 ml-4 flex-shrink-0">
                  <button
                    onClick={() => togglePublish(post.id)}
                    className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                      post.published
                        ? 'bg-green-50 text-green-700 hover:bg-green-100'
                        : 'bg-gray-100 text-navy-400 hover:bg-gray-200'
                    }`}
                  >
                    {post.published ? '✅ Đã đăng' : '📋 Nháp'}
                  </button>
                  <Link
                    href={`/admin/bai-viet/sua?id=${post.id}`}
                    className="text-sm px-3 py-1.5 rounded-lg text-primary-600 hover:bg-primary-50 transition-colors"
                  >
                    Sửa
                  </Link>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="text-sm px-3 py-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
