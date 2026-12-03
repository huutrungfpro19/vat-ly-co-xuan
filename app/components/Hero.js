import Link from 'next/link'

export default function Hero() {
  return (
    <section className="pt-24 pb-20 bg-gradient-to-b from-primary-50/60 via-[[#f5f0e8] to-[[#ede8e1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-accent-100 text-accent-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              🏆 Top 1 Luyện thi Vật Lý
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 leading-tight mb-6">
              Chinh phục{' '}
              <span className="text-primary-600">Vật Lý</span>{' '}
              cùng Cô Xuân
            </h1>
            <p className="text-lg text-navy-500 mb-8 leading-relaxed">
              Phương pháp giảng dạy độc quyền, giúp hàng trăm học sinh đạt điểm 8+ trong kỳ thi THPT Quốc gia. Học thật, hiểu thật, điểm thật!
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <a href="#features" className="btn-primary">Xem phương pháp</a>
              <a href="https://zalo.me/0123456789" target="_blank" className="btn-outline">
                💬 Tư vấn Zalo
              </a>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">500+</div>
                <div className="text-sm text-navy-400">Học sinh</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">95%</div>
                <div className="text-sm text-navy-400">Đạt 8+</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">10+</div>
                <div className="text-sm text-navy-400">Năm kinh nghiệm</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-500 to-primary-800 rounded-2xl p-8 text-white text-center shadow-xl">
              <div className="w-48 h-48 mx-auto bg-white/15 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                <span className="text-6xl">👩‍🏫</span>
              </div>
              <h3 className="text-xl font-bold">Cô Xuân</h3>
              <p className="text-primary-200">Giáo viên Vật Lý</p>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent-300/30 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary-300/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
