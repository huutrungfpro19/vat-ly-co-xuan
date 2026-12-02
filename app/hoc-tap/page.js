'use client'
import Link from 'next/link'

export default function Dashboard() {
  const stats = [
    { label: 'Buổi đã học', value: '24', icon: '📖', color: 'bg-primary-50 text-primary-600' },
    { label: 'Điểm trung bình', value: '8.5', icon: '⭐', color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Bài tập hoàn thành', value: '89%', icon: '✅', color: 'bg-green-50 text-green-600' },
    { label: 'Xếp hạng lớp', value: '#3', icon: '🏆', color: 'bg-purple-50 text-purple-600' },
  ]

  const lessons = [
    { id: 1, title: 'Dao động điều hòa - Phần 1', date: '28/11/2024', status: 'done', hasVideo: true, hasHomework: true },
    { id: 2, title: 'Dao động điều hòa - Phần 2', date: '30/11/2024', status: 'done', hasVideo: true, hasHomework: true },
    { id: 3, title: 'Con lắc lò xo', date: '02/12/2024', status: 'current', hasVideo: true, hasHomework: false },
    { id: 4, title: 'Con lắc đơn', date: '05/12/2024', status: 'upcoming', hasVideo: false, hasHomework: false },
    { id: 5, title: 'Dao động tắt dần - Cưỡng bức', date: '07/12/2024', status: 'upcoming', hasVideo: false, hasHomework: false },
  ]

  const statusColors = {
    done: 'bg-green-100 text-green-700',
    current: 'bg-primary-100 text-primary-700',
    upcoming: 'bg-gray-100 text-navy-400',
  }

  const statusLabels = {
    done: 'Đã học',
    current: 'Đang học',
    upcoming: 'Sắp tới',
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">Xin chào, Nguyễn Văn A! 👋</h1>
        <p className="text-navy-400">Chào mừng trở lại với lớp Vật Lý</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <div key={i} className={`rounded-xl p-4 ${s.color}`}>
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="text-2xl font-bold">{s.value}</div>
            <div className="text-sm opacity-75">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-lg font-bold text-navy-900">📚 Danh sách buổi học</h2>
        </div>
        <div className="divide-y">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/hoc-tap/buoi/${lesson.id}`}
              className="flex items-center px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className={`w-3 h-3 rounded-full mr-4 ${lesson.status === 'done' ? 'bg-green-500' : lesson.status === 'current' ? 'bg-primary-500' : 'bg-gray-300'}`} />
              <div className="flex-1">
                <h3 className="font-medium text-navy-900">{lesson.title}</h3>
                <p className="text-sm text-navy-400">{lesson.date}</p>
              </div>
              <div className="flex items-center space-x-3">
                {lesson.hasVideo && <span className="text-sm" title="Có video">🎬</span>}
                {lesson.hasHomework && <span className="text-sm" title="Có bài tập">📝</span>}
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[lesson.status]}`}>
                  {statusLabels[lesson.status]}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
