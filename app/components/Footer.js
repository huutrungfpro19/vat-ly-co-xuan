import Link from 'next/link'

export default function Footer() {
  return (
    <footer>
      <section className="py-16 bg-gradient-to-r from-primary-700 to-primary-800">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sẵn sàng chinh phục Vật Lý?</h2>
          <p className="text-primary-200 mb-8 text-lg">Đăng ký ngay để nhận buổi học thử miễn phí!</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://zalo.me/0123456789" target="_blank" className="bg-white text-primary-700 font-bold py-3 px-8 rounded-lg hover:bg-gray-50 transition-colors shadow-md">
              💬 Nhắn Zalo
            </a>
            <a href="tel:0123456789" className="border-2 border-white/80 text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors">
              📞 0123 456 789
            </a>
          </div>
        </div>
      </section>

      <div className="bg-navy-950 text-navy-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">VL</span>
                </div>
                <span className="font-bold text-xl text-white">Cô Xuân</span>
              </div>
              <p className="text-navy-400 text-sm leading-relaxed">Lớp Vật Lý Cô Xuân - Nơi kiến thức Vật Lý trở nên đơn giản và thú vị.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Liên kết</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-primary-300 transition-colors">Phương pháp</a></li>
                <li><a href="#courses" className="hover:text-primary-300 transition-colors">Khóa học</a></li>
                <li><a href="#about" className="hover:text-primary-300 transition-colors">Giới thiệu</a></li>
                <li><Link href="/login" className="hover:text-primary-300 transition-colors">Đăng nhập</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Liên hệ</h4>
              <ul className="space-y-2 text-sm">
                <li>📞 0123 456 789</li>
                <li>📧 coxuan.vatly@gmail.com</li>
                <li>📍 TP. Hồ Chí Minh</li>
                <li>⏰ T2-T7: 8h-21h</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-navy-800 mt-8 pt-8 text-center text-navy-500 text-sm">
            © 2024 Lớp Vật Lý Cô Xuân. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
