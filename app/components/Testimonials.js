export default function Testimonials() {
  const testimonials = [
    {
      name: 'Nguyễn Thị Hà',
      role: 'Phụ huynh học sinh lớp 12',
      content: 'Con tôi từ 5 điểm Vật Lý lên 8.5 sau 3 tháng học với cô Xuân. Phương pháp giảng dạy rất dễ hiểu, con rất thích học.',
      rating: 5,
    },
    {
      name: 'Trần Minh Đức',
      role: 'Học sinh lớp 12 - 9.6 điểm thi THPT',
      content: 'Cô Xuân dạy rất tâm huyết. Nhờ cô mà em hiểu được bản chất Vật Lý chứ không phải học thuộc công thức.',
      rating: 5,
    },
    {
      name: 'Lê Văn Hùng',
      role: 'Phụ huynh học sinh lớp 11',
      content: 'Rất hài lòng với chất lượng giảng dạy. Hệ thống theo dõi điểm số giúp phụ huynh nắm được tình hình học tập của con.',
      rating: 5,
    },
    {
      name: 'Phạm Thị Mai',
      role: 'Học sinh lớp 11 - Giải Nhì HSG TP',
      content: 'Em đã đạt giải Nhì học sinh giỏi thành phố nhờ được cô hướng dẫn. Cô luôn sẵn sàng giải đáp thắc mắc bất cứ lúc nào.',
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Học sinh & Phụ huynh nói gì?</h2>
        <p className="text-center text-navy-400 mb-12 max-w-2xl mx-auto">
          Hàng trăm phụ huynh và học sinh tin tưởng lựa chọn
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="card">
              <div className="flex text-accent-400 mb-3 text-sm">
                {[...Array(t.rating)].map((_, j) => (
                  <span key={j}>⭐</span>
                ))}
              </div>
              <p className="text-navy-600 mb-4 italic leading-relaxed">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-700 font-bold text-sm">{t.name[0]}</span>
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold text-navy-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-navy-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
