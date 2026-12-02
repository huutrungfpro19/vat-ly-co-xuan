'use client'
import { useAuth } from '../lib/auth'
import { useState } from 'react'

export default function BangDiem() {
  const { user } = useAuth()
  const [selectedYear, setSelectedYear] = useState('2024-2025')

  // Demo data - subject scores
  const subjects = [
    {
      name: 'Vật Lý',
      color: 'bg-primary-600',
      colorLight: 'bg-primary-50',
      textColor: 'text-primary-700',
      tbNam: 8.5,
      hk1: { tb: 8.3, scores: { tx1: 8.0, tx2: 8.5, gk: 8.0, ck: 8.5 } },
      hk2: { tb: 8.7, scores: { tx1: 9.0, tx2: 8.5, gk: 8.5, ck: 9.0 } },
    },
    {
      name: 'Toán',
      color: 'bg-blue-600',
      colorLight: 'bg-blue-50',
      textColor: 'text-blue-700',
      tbNam: 7.8,
      hk1: { tb: 7.5, scores: { tx1: 7.0, tx2: 8.0, gk: 7.5, ck: 7.5 } },
      hk2: { tb: 8.1, scores: { tx1: 8.0, tx2: 8.5, gk: 7.5, ck: 8.5 } },
    },
    {
      name: 'Hóa Học',
      color: 'bg-orange-500',
      colorLight: 'bg-orange-50',
      textColor: 'text-orange-700',
      tbNam: 8.2,
      hk1: { tb: 8.0, scores: { tx1: 7.5, tx2: 8.5, gk: 8.0, ck: 8.0 } },
      hk2: { tb: 8.4, scores: { tx1: 8.5, tx2: 8.0, gk: 8.5, ck: 8.5 } },
    },
  ]

  const overallTB = (subjects.reduce((s, sub) => s + sub.tbNam, 0) / subjects.length).toFixed(1)

  const scoreColor = (s) => {
    if (s >= 8.5) return 'text-green-600 bg-green-50'
    if (s >= 6.5) return 'text-primary-600 bg-primary-50'
    if (s >= 5.0) return 'text-amber-600 bg-amber-50'
    return 'text-red-600 bg-red-50'
  }

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-sm text-navy-400 mb-1">Mã học sinh: {user?.email?.split('@')[0]?.toUpperCase() || 'HS001'}</div>
          <h1 className="text-2xl font-bold text-navy-900">Bảng điểm</h1>
        </div>
        <select
          value={selectedYear}
          onChange={e => setSelectedYear(e.target.value)}
          className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-navy-700 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="2024-2025">2024 - 2025</option>
          <option value="2023-2024">2023 - 2024</option>
        </select>
      </div>

      {/* TB Overview cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="text-xs text-navy-400 mb-1">TB cả năm</div>
          <div className={`text-2xl font-bold ${parseFloat(overallTB) >= 8 ? 'text-green-600' : 'text-primary-600'}`}>{overallTB}</div>
        </div>
        {subjects.map(sub => (
          <div key={sub.name} className="bg-white rounded-2xl p-4 border border-gray-100">
            <div className="flex items-center space-x-1.5 mb-1">
              <div className={`w-2 h-2 rounded-full ${sub.color}`} />
              <div className="text-xs text-navy-400">{sub.name}</div>
            </div>
            <div className="text-2xl font-bold text-navy-900">{sub.tbNam}</div>
          </div>
        ))}
      </div>

      {/* Subject cards */}
      <div className="space-y-4">
        {subjects.map(sub => (
          <div key={sub.name} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {/* Subject header */}
            <div className={`${sub.color} px-5 py-3 flex items-center justify-between`}>
              <h3 className="text-white font-semibold text-sm">{sub.name}</h3>
              <div className="flex items-center space-x-3">
                <span className="text-white/70 text-xs">TB năm</span>
                <span className="bg-white/20 text-white font-bold text-sm px-2.5 py-0.5 rounded-lg">{sub.tbNam}</span>
              </div>
            </div>

            <div className="p-5">
              {/* HK1 */}
              <div className="mb-4">
                <div className="flex items-center space-x-2 mb-3">
                  <div className={`w-6 h-6 rounded-lg ${sub.colorLight} flex items-center justify-center`}>
                    <span className={`text-xs font-bold ${sub.textColor}`}>1</span>
                  </div>
                  <span className="text-sm font-semibold text-navy-900">Học kỳ 1</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${scoreColor(sub.hk1.tb)}`}>
                    TB: {sub.hk1.tb}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 ml-8">
                  {Object.entries(sub.hk1.scores).map(([key, val]) => (
                    <div key={key} className="bg-gray-50 rounded-xl p-3 text-center">
                      <div className="text-[10px] text-navy-400 uppercase tracking-wide mb-1">
                        {key === 'tx1' ? 'TX 1' : key === 'tx2' ? 'TX 2' : key.toUpperCase()}
                      </div>
                      <div className={`text-lg font-bold ${val >= 8 ? 'text-green-600' : val >= 6.5 ? 'text-navy-900' : 'text-amber-600'}`}>
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 my-4" />

              {/* HK2 */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <div className={`w-6 h-6 rounded-lg ${sub.colorLight} flex items-center justify-center`}>
                    <span className={`text-xs font-bold ${sub.textColor}`}>2</span>
                  </div>
                  <span className="text-sm font-semibold text-navy-900">Học kỳ 2</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${scoreColor(sub.hk2.tb)}`}>
                    TB: {sub.hk2.tb}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 ml-8">
                  {Object.entries(sub.hk2.scores).map(([key, val]) => (
                    <div key={key} className="bg-gray-50 rounded-xl p-3 text-center">
                      <div className="text-[10px] text-navy-400 uppercase tracking-wide mb-1">
                        {key === 'tx1' ? 'TX 1' : key === 'tx2' ? 'TX 2' : key.toUpperCase()}
                      </div>
                      <div className={`text-lg font-bold ${val >= 8 ? 'text-green-600' : val >= 6.5 ? 'text-navy-900' : 'text-amber-600'}`}>
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
