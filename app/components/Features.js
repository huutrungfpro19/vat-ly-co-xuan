export default function Features() {
  const features = [
    { icon: '📚', title: 'Lý thuyết trọng tâm', desc: 'Tóm tắt lý thuyết cốt lõi, dễ hiểu, dễ nhớ. Không lan man, đi thẳng vào trọng tâm đề thi.' },
    { icon: '✍️', title: 'Bài tập phân dạng', desc: 'Hệ thống bài tập từ cơ bản đến nâng cao, phân dạng rõ ràng theo từng chuyên đề.' },
    { icon: '🔬', title: 'Thí nghiệm minh họa', desc: 'Video thí nghiệm thực tế giúp học sinh hình dung và hiểu sâu các hiện tượng vật lý.' },
    { icon: '📝', title: 'Thi thử định kỳ', desc: 'Đề thi thử hàng tháng theo cấu trúc đề thi thật, có chấm điểm và phân tích chi tiết.' },
    { icon: '📊', title: 'Theo dõi tiến độ', desc: 'Hệ thống theo dõi điểm số và tiến bộ của từng học sinh qua từng giai đoạn.' },
    { icon: '💬', title: 'Hỗ trợ 24/7', desc: 'Nhóm Zalo giải đáp thắc mắc bất cứ lúc nào. Không để học sinh bế tắc với bài tập.' },
  ]

  return (
    <section id="features" className="py-20 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Phương pháp giảng dạy</h2>
        <p className="text-center text-navy-400 mb-12 max-w-2xl mx-auto">
          6 bước học tập hiệu quả giúp học sinh nắm vững kiến thức và tự tin trong mọi kỳ thi
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="card group hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:bg-primary-100 transition-colors">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-2">{f.title}</h3>
              <p className="text-navy-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
