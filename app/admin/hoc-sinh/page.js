'use client'
import { useState, useEffect } from 'react'

export default function AdminStudents() {
  const [students, setStudents] = useState([])

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    setStudents(users.filter(u => u.role !== 'admin'))
  }, [])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">👩‍🎓 Quản lý học sinh</h1>
        <p className="text-navy-400 mt-1">{students.length} học sinh đã đăng ký</p>
      </div>

      {students.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-4">👥</div>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Chưa có học sinh nào</h3>
          <p className="text-navy-400">Khi học sinh đăng ký tài khoản, thông tin sẽ hiển thị tại đây</p>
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
                  <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Ngày ĐK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {students.map((s) => (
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
                    <td className="px-6 py-4 text-sm text-navy-400">
                      {s.createdAt ? new Date(s.createdAt).toLocaleDateString('vi-VN') : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
