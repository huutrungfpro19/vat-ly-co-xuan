'use client'
import { useAuth } from '../lib/auth'

export default function ProfilePage() {
  const { user } = useAuth()

  const student = {
    name: user?.name || 'Nguyễn Văn A',
    phone: user?.phone || '0123456789',
    email: user?.email || 'nguyenvana@gmail.com',
    school: user?.school || 'THPT Nguyễn Thượng Hiền',
    grade: user?.grade || 'Lớp 12',
    parentName: 'Nguyễn Văn B',
    parentPhone: '0987654321',
    joinDate: '01/09/2024',
  }

  const infoSections = [
    {
      title: 'Thông tin học sinh',
      icon: (
        <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
      ),
      fields: [
        { label: 'Họ và tên', value: student.name },
        { label: 'Email', value: student.email },
        { label: 'Số điện thoại', value: student.phone },
        { label: 'Trường', value: student.school },
        { label: 'Khối', value: student.grade },
      ],
    },
    {
      title: 'Thông tin phụ huynh',
      icon: (
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
      ),
      fields: [
        { label: 'Họ tên phụ huynh', value: student.parentName },
        { label: 'SĐT phụ huynh', value: student.parentPhone },
      ],
    },
    {
      title: 'Thông tin khóa học',
      icon: (
        <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
      ),
      fields: [
        { label: 'Ngày tham gia', value: student.joinDate },
        { label: 'Trạng thái', value: 'Đang học', badge: true },
      ],
    },
  ]

  const initials = student.name.split(' ').pop()?.[0] || 'A'

  return (
    <div className="max-w-3xl">
      {/* Profile header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
        <div className="flex items-center space-x-5">
          <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0">
            <span className="text-3xl font-bold text-primary-600">{initials}</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-navy-900">{student.name}</h1>
            <p className="text-sm text-navy-400 mt-0.5">{student.school}</p>
            <div className="flex items-center space-x-2 mt-2">
              <span className="bg-green-50 text-green-600 text-xs font-medium px-2.5 py-0.5 rounded-full">Đang học</span>
              <span className="bg-primary-50 text-primary-600 text-xs font-medium px-2.5 py-0.5 rounded-full">{student.grade}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info sections */}
      <div className="space-y-4">
        {infoSections.map((section, si) => (
          <div key={si} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50 flex items-center space-x-2">
              <div className="w-7 h-7 bg-gray-50 rounded-lg flex items-center justify-center">
                {section.icon}
              </div>
              <h3 className="font-semibold text-navy-900 text-sm">{section.title}</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {section.fields.map((field, fi) => (
                <div key={fi} className="flex items-center justify-between px-5 py-3.5">
                  <span className="text-sm text-navy-400">{field.label}</span>
                  {field.badge ? (
                    <span className="bg-green-50 text-green-600 text-xs font-medium px-2.5 py-0.5 rounded-full">{field.value}</span>
                  ) : (
                    <span className="text-sm font-medium text-navy-900">{field.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Contact footer */}
      <div className="mt-6 bg-primary-50 rounded-2xl p-4 flex items-center space-x-3">
        <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
        </div>
        <div>
          <p className="text-sm font-medium text-primary-800">Liên hệ cập nhật thông tin</p>
          <p className="text-xs text-primary-600">Cô Xuân: 0123 456 789</p>
        </div>
      </div>
    </div>
  )
}
