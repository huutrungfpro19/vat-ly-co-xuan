import './globals.css'
import { AuthProvider } from './lib/auth'
import AppInit from './components/AppInit'

export const metadata = {
  title: 'Lớp Vật Lý Cô Xuân - Luyện thi THPT Quốc gia',
  description: 'Lớp học Vật Lý chất lượng cao với phương pháp giảng dạy hiệu quả, giúp học sinh đạt điểm cao trong kỳ thi THPT Quốc gia.',
  keywords: 'vật lý, luyện thi, THPT quốc gia, cô Xuân, học vật lý',
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className="antialiased">
        <AuthProvider>
          <AppInit>{children}</AppInit>
        </AuthProvider>
      </body>
    </html>
  )
}
