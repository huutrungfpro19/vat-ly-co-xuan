export default function About() {
  const achievements = [
    { icon: '🎓', label: 'Thạc sĩ Vật Lý', desc: 'ĐH Sư phạm TP.HCM' },
    { icon: '📖', label: '10+ năm giảng dạy', desc: 'Kinh nghiệm phong phú' },
    { icon: '🏆', label: 'GV Giỏi cấp Thành phố', desc: 'Nhiều năm liên tục' },
    { icon: '📚', label: 'Tác giả sách', desc: 'Bài tập Vật Lý chọn lọc' },
    { icon: '⭐', label: '500+ học sinh', desc: 'Đã đào tạo thành công' },
    { icon: '🎯', label: '95% đạt 8+', desc: 'Trong kỳ thi THPT QG' },
  ]

  return (
    <section id="about" className="py-20 bg-[#f2efeb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Về Cô Xuân</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          <div className="bg-gradient-to-br from-primary-100 to-primary-200/50 rounded-2xl p-8 text-center">
            <div className="w-64 h-64 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-8xl">👩‍🏫</span>
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mt-6">Cô Nguyễn Thị Xuân</h3>
            <p className="text-navy-500">Giáo viên Vật Lý THPT</p>
          </div>
          <div>
            <p className="text-lg text-navy-500 mb-8 leading-relaxed">
              Với hơn 10 năm kinh nghiệm giảng dạy và luyện thi, cô Xuân đã giúp hàng trăm học sinh
              chinh phục môn Vật Lý và đạt kết quả xuất sắc trong kỳ thi THPT Quốc gia.
              Phương pháp giảng dạy của cô tập trung vào việc giúp học sinh hiểu bản chất,
              không học vẹt, từ đó tự tin giải quyết mọi dạng bài tập.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {achievements.map((a, i) => (
                <div key={i} className="text-center p-3 bg-white rounded-lg border border-gray-100">
                  <div className="text-2xl mb-1">{a.icon}</div>
                  <div className="font-semibold text-sm text-navy-900">{a.label}</div>
                  <div className="text-xs text-navy-400">{a.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
