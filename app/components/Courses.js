export default function Courses() {
  const courses = [
    {
      grade: 'Lớp 10',
      topics: ['Động học chất điểm', 'Động lực học', 'Cân bằng và chuyển động rắn', 'Năng lượng', 'Chất khí'],
      schedule: 'Thứ 3 & 5 (18h-20h)',
      price: '800.000đ/tháng',
      featured: false,
    },
    {
      grade: 'Lớp 11',
      topics: ['Điện tích - Điện trường', 'Dòng điện không đổi', 'Từ trường', 'Cảm ứng điện từ', 'Quang học'],
      schedule: 'Thứ 2 & 4 (18h-20h)',
      price: '900.000đ/tháng',
      featured: true,
    },
    {
      grade: 'Lớp 12',
      topics: ['Dao động cơ', 'Sóng cơ & Sóng âm', 'Điện xoay chiều', 'Sóng điện từ', 'Lượng tử ánh sáng'],
      schedule: 'Thứ 7 & CN (8h-10h)',
      price: '1.000.000đ/tháng',
      featured: false,
    },
  ]

  return (
    <section id="courses" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Khóa học</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Chương trình học được thiết kế riêng cho từng khối lớp, bám sát đề thi
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((c, i) => (
            <div key={i} className={`card relative ${c.featured ? 'ring-2 ring-primary-500 scale-105' : ''}`}>
              {c.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                  PHỔ BIẾN NHẤT
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{c.grade}</h3>
              <ul className="space-y-2 mb-6">
                {c.topics.map((t, j) => (
                  <li key={j} className="flex items-start text-gray-600">
                    <span className="text-primary-500 mr-2 mt-1">✓</span>{t}
                  </li>
                ))}
              </ul>
              <div className="border-t pt-4">
                <p className="text-sm text-gray-500 mb-1">📅 {c.schedule}</p>
                <p className="text-2xl font-bold text-primary-600">{c.price}</p>
              </div>
              <a href="https://zalo.me/0123456789" target="_blank" className="btn-primary w-full text-center mt-4 block">
                Đăng ký ngay
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
