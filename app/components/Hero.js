import Link from 'next/link'

export default function Hero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-accent-100 text-accent-500 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              🏆 Top 1 Luyện thi Vật Lý
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Chinh phục{' '}
              <span className="text-primary-600">Vật Lý</span>{' '}
              cùng Cô Xuân
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Phương pháp giảng dạy độc quyền, giúp hàng trăm học sinh đạt điểm 8+ trong kỳ thi THPT Quốc gia. Học thật, hiểu thật, điểm thật!
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#courses" className="btn-primary">Xem khóa học</a>
              <a href="https://zalo.me/0123456789" target="_blank" className="btn-outline">
                💬 Tư vấn Zalo
              </a>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">500+</div>
                <div className="text-sm text-gray-500">Học sinh</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">95%</div>
                <div className="text-sm text-gray-500">Đạt 8+</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">10+</div>
                <div className="text-sm text-gray-500">Năm kinh nghiệm</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl p-8 text-white text-center">
              <div className="w-48 h-48 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-6xl">👩‍🏫</span>
              </div>
              <h3 className="text-xl font-bold">Cô Xuân</h3>
              <p className="text-primary-100">Giáo viên Vật Lý</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
