'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminStudents() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadStudents()
  }, [])

  const loadStudents = () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    setStudents(users.filter(u => u.role !== 'admin'))
  }

  const deleteStudent = (id) => {
    if (!confirm('Xác nhận xóa học sinh này?')) return
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const updated = users.filter(u => u.id !== id)
    localStorage.setItem('users', JSON.stringify(updated))
    loadStudents()
  }

  const filtered = students.filter(s => {
    if (!search) return true
    const q = search.toLowerCase()
    return s.name?.toLowerCase().includes(q) || s.email?.toLowerCase().includes(q) || s.phone?.includes(q) || s.school?.toLowerCase().includes(q)
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">👩‍🎓 Quản lý học sinh</h1>
          <p className="text-navy-400 mt-1">{students.length} học sinh</p>
        </div>
        <Link href="/admin/hoc-sinh/them" className="btn-primary flex items-center space-x-2">
          <span>+</span>
          <span>Thêm học sinh</span>
        </Link>
      </div>

      {/* Search */}
      {students.length > 0 && (
        <div className="mb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Tìm theo tên, email, SĐT, trường..."
            className="w-full md:w-96 px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-navy-800 bg-white"
          />
        </div>
      )}

      {students.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-4">👥</div>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Chưa có học sinh nào</h3>
          <p className="text-navy-400 mb-6">Thêm học sinh hoặc chờ học sinh tự đăng ký</p>
          <Link href="/admin/hoc-sinh/them" className="btn-primary inline-block">Thêm học sinh mới</Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Họ tên</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Email</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">SĐT</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Trường</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Lớp</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Ngày ĐK</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-navy-400 uppercase"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-primary-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center">
                          <span className="text-primary-700 font-semibold text-xs">
                            {s.name?.charAt(0)?.toUpperCase() || '?'}
                          </span>
                        </div>
                        <span className="font-medium text-navy-900">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-navy-500">{s.email || '—'}</td>
                    <td className="px-6 py-4 text-sm text-navy-500">{s.phone || '—'}</td>
                    <td className="px-6 py-4 text-sm text-navy-500">{s.school || '—'}</td>
                    <td className="px-6 py-4 text-sm text-navy-500">{s.grade || '—'}</td>
                    <td className="px-6 py-4 text-sm text-navy-400">
                      {s.createdAt ? new Date(s.createdAt).toLocaleDateString('vi-VN') : '—'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => deleteStudent(s.id)}
                        className="text-sm px-3 py-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {search && filtered.length === 0 && (
            <div className="p-8 text-center text-navy-400">
              Không tìm thấy học sinh nào phù hợp với &ldquo;{search}&rdquo;
            </div>
          )}
        </div>
      )}
    </div>
  )
}
