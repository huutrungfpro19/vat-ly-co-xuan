'use client'
import { useState } from 'react'

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState('12')

  const data = {
    '10': [
      { rank: 1, name: 'Nguyễn Minh Anh', school: 'THPT Chuyên Lê Hồng Phong', avg: 9.2 },
      { rank: 2, name: 'Trần Đức Huy', school: 'THPT Nguyễn Thị Minh Khai', avg: 9.0 },
      { rank: 3, name: 'Lê Thị Mai', school: 'THPT Gia Định', avg: 8.8 },
      { rank: 4, name: 'Phạm Văn Nam', school: 'THPT Trần Đại Nghĩa', avg: 8.6 },
      { rank: 5, name: 'Hoàng Thị Lan', school: 'THPT Bùi Thị Xuân', avg: 8.5 },
    ],
    '11': [
      { rank: 1, name: 'Võ Thanh Tùng', school: 'THPT Chuyên Trần Đại Nghĩa', avg: 9.5 },
      { rank: 2, name: 'Nguyễn Thị Hồng', school: 'THPT Lê Quý Đôn', avg: 9.3 },
      { rank: 3, name: 'Đặng Minh Tuấn', school: 'THPT Nguyễn Thượng Hiền', avg: 9.1 },
      { rank: 4, name: 'Bùi Thị Ngọc', school: 'THPT Marie Curie', avg: 8.9 },
      { rank: 5, name: 'Lý Hoàng Long', school: 'THPT Chuyên Lê Hồng Phong', avg: 8.7 },
    ],
    '12': [
      { rank: 1, name: 'Trần Quốc Bảo', school: 'THPT Chuyên Lê Hồng Phong', avg: 9.8 },
      { rank: 2, name: 'Nguyễn Thị Thanh', school: 'THPT Nguyễn Thượng Hiền', avg: 9.5 },
      { rank: 3, name: 'Lê Minh Khôi', school: 'THPT Trần Đại Nghĩa', avg: 9.3 },
      { rank: 4, name: 'Phạm Thị Hạnh', school: 'THPT Gia Định', avg: 9.1 },
      { rank: 5, name: 'Hoàng Văn Đức', school: 'THPT Marie Curie', avg: 8.9 },
    ],
  }

  const medals = ['🥇', '🥈', '🥉']

  return (
    <section id="leaderboard" className="py-20 bg-[#faf8f5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">🏆 Bảng xếp hạng</h2>
        <p className="text-center text-navy-400 mb-8">Top học sinh xuất sắc nhất tháng này</p>

        <div className="flex justify-center space-x-2 mb-8">
          {['10', '11', '12'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${
                activeTab === tab
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-gray-100 text-navy-500 hover:bg-gray-200'
              }`}
            >
              Lớp {tab}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {data[activeTab].map((s, i) => (
            <div key={i} className={`flex items-center px-6 py-4 ${i !== data[activeTab].length - 1 ? 'border-b border-gray-50' : ''} hover:bg-primary-50/30 transition-colors`}>
              <div className="text-2xl w-10">{i < 3 ? medals[i] : <span className="text-navy-300 text-lg font-bold">{s.rank}</span>}</div>
              <div className="flex-1 ml-4">
                <h4 className="font-semibold text-navy-900">{s.name}</h4>
                <p className="text-sm text-navy-400">{s.school}</p>
              </div>
              <div className="text-right">
                <span className={`text-xl font-bold ${s.avg >= 9.0 ? 'text-primary-600' : 'text-accent-600'}`}>
                  {s.avg.toFixed(1)}
                </span>
                <p className="text-xs text-navy-300">Điểm TB</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
