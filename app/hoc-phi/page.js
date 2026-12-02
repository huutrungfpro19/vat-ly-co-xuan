export default function TuitionPage() {
  const payments = [
    { id: 1, month: 'Tháng 9/2024', amount: '1.000.000đ', status: 'paid', date: '05/09/2024' },
    { id: 2, month: 'Tháng 10/2024', amount: '1.000.000đ', status: 'paid', date: '03/10/2024' },
    { id: 3, month: 'Tháng 11/2024', amount: '1.000.000đ', status: 'paid', date: '02/11/2024' },
    { id: 4, month: 'Tháng 12/2024', amount: '1.000.000đ', status: 'pending', date: null },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900 mb-6">💰 Học phí</h1>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="text-sm text-navy-400 mb-1">Học phí / tháng</div>
          <div className="text-2xl font-bold text-navy-900">1.000.000đ</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="text-sm text-navy-400 mb-1">Trạng thái tháng này</div>
          <div className="text-2xl font-bold text-yellow-600">Chưa đóng</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm mb-8">
        <div className="p-6 border-b">
          <h2 className="font-bold text-navy-900">Lịch sử đóng học phí</h2>
        </div>
        <div className="divide-y">
          {payments.map((p) => (
            <div key={p.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <h3 className="font-medium text-navy-900">{p.month}</h3>
                {p.date && <p className="text-sm text-navy-400">Ngày đóng: {p.date}</p>}
              </div>
              <div className="flex items-center space-x-4">
                <span className="font-semibold text-navy-900">{p.amount}</span>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                  p.status === 'paid'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {p.status === 'paid' ? '✅ Đã đóng' : '⏳ Chưa đóng'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-primary-50 rounded-xl p-6">
        <h3 className="font-bold text-primary-900 mb-3">🏦 Thông tin chuyển khoản</h3>
        <div className="space-y-2 text-sm text-primary-800">
          <p><strong>Ngân hàng:</strong> Vietcombank</p>
          <p><strong>Số tài khoản:</strong> 0123456789</p>
          <p><strong>Chủ tài khoản:</strong> NGUYEN THI XUAN</p>
          <p><strong>Nội dung CK:</strong> [Tên học sinh] - [Lớp] - HP [Tháng]</p>
        </div>
        <p className="text-xs text-primary-600 mt-3">* Vui lòng chuyển khoản trước ngày 5 hàng tháng</p>
      </div>
    </div>
  )
}
