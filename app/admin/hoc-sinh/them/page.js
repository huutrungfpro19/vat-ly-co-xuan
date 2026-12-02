'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AddStudent() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    school: '',
    grade: '',
    password: ''
  })
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.name || !form.email || !form.password) {
      setError('Vui lòng điền họ tên, email và mật khẩu')
      return
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]')

    if (users.find(u => u.email === form.email)) {
      setError('Email này đã được đăng ký')
      return
    }

    const newStudent = {
      id: Date.now().toString(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      school: form.school,
      grade: form.grade,
      password: form.password,
      role: 'student',
      createdAt: new Date().toISOString()
    }

    users.push(newStudent)
    localStorage.setItem('users', JSON.stringify(users))
    router.push('/admin/hoc-sinh')
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center space-x-3 mb-6">
        <Link href="/admin/hoc-sinh" className="text-navy-400 hover:text-navy-600 transition-colors">
          ← Quay lại
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 md:p-8">
        <h1 className="text-2xl font-bold text-navy-900 mb-6">➕ Thêm học sinh mới</h1>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">
              Họ và tên <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({...form, name: e.target.value})}
              placeholder="Nguyễn Văn A"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({...form, email: e.target.value})}
                placeholder="email@example.com"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">
                Số điện thoại
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({...form, phone: e.target.value})}
                placeholder="0901 234 567"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">Trường</label>
              <input
                type="text"
                value={form.school}
                onChange={(e) => setForm({...form, school: e.target.value})}
                placeholder="THPT Nguyễn Du"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">Lớp</label>
              <input
                type="text"
                value={form.grade}
                onChange={(e) => setForm({...form, grade: e.target.value})}
                placeholder="12A1"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">
              Mật khẩu <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({...form, password: e.target.value})}
              placeholder="Tối thiểu 6 ký tự"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800"
            />
          </div>

          <div className="flex items-center space-x-3 pt-4">
            <button type="submit" className="btn-primary px-6">
              Thêm học sinh
            </button>
            <Link href="/admin/hoc-sinh" className="px-6 py-2.5 text-navy-500 hover:text-navy-700 transition-colors">
              Hủy
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
