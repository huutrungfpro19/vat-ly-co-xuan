export default function ScoresPage() {
  const summary = {
    average: 8.5,
    above8: 18,
    total: 24,
  }

  const scores = [
    { id: 1, name: 'KT 15 phút - Dao động cơ', date: '15/09/2024', score: 8.0, type: '15 phút' },
    { id: 2, name: 'KT 1 tiết - Chương 1', date: '28/09/2024', score: 7.5, type: '1 tiết' },
    { id: 3, name: 'KT 15 phút - Sóng cơ', date: '10/10/2024', score: 9.0, type: '15 phút' },
    { id: 4, name: 'Thi giữa kỳ 1', date: '25/10/2024', score: 8.5, type: 'Giữa kỳ' },
    { id: 5, name: 'KT 15 phút - Điện xoay chiều', date: '08/11/2024', score: 9.5, type: '15 phút' },
    { id: 6, name: 'KT 1 tiết - Chương 2-3', date: '20/11/2024', score: 8.0, type: '1 tiết' },
    { id: 7, name: 'Thi thử lần 1', date: '01/12/2024', score: 8.8, type: 'Thi thử' },
  ]

  const getScoreColor = (score) => {
    if (score >= 9) return 'text-green-600 bg-green-50'
    if (score >= 8) return 'text-primary-600 bg-primary-50'
    if (score >= 6.5) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900 mb-6">📊 Bảng điểm</h1>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <div className="text-3xl font-bold text-primary-600">{summary.average}</div>
          <div className="text-sm text-navy-400">Điểm trung bình</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <div className="text-3xl font-bold text-green-600">{summary.above8}</div>
          <div className="text-sm text-navy-400">Bài đạt 8+</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <div className="text-3xl font-bold text-gray-700">{summary.total}</div>
          <div className="text-sm text-navy-400">Tổng bài KT</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Bài kiểm tra</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Ngày</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Loại</th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-navy-400 uppercase">Điểm</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {scores.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-navy-900">{s.name}</td>
                <td className="px-6 py-4 text-sm text-navy-400">{s.date}</td>
                <td className="px-6 py-4">
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-navy-500">{s.type}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`font-bold text-lg px-3 py-1 rounded-lg ${getScoreColor(s.score)}`}>
                    {s.score.toFixed(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
