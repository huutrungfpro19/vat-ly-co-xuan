'use client'
import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Kiểm tra đăng nhập từ localStorage
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch {
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])

  // Đăng ký tài khoản mới
  const register = (userData) => {
    // Lấy danh sách users hiện có
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    // Kiểm tra số điện thoại đã tồn tại chưa
    const exists = users.find(u => u.phone === userData.phone)
    if (exists) {
      return { success: false, error: 'Số điện thoại đã được đăng ký' }
    }

    // Tạo user mới
    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      phone: userData.phone,
      password: userData.password,
      email: userData.email || '',
      school: userData.school || '',
      grade: userData.grade || '11',
      parentPhone: userData.parentPhone || '',
      avatar: null,
      createdAt: new Date().toISOString()
    }

    // Lưu vào danh sách
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    // Tự động đăng nhập
    const { password, ...safeUser } = newUser
    setUser(safeUser)
    localStorage.setItem('user', JSON.stringify(safeUser))

    return { success: true }
  }

  // Đăng nhập
  const login = (phone, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const found = users.find(u => u.phone === phone && u.password === password)

    if (!found) {
      return { success: false, error: 'Số điện thoại hoặc mật khẩu không đúng' }
    }

    const { password: pw, ...safeUser } = found
    setUser(safeUser)
    localStorage.setItem('user', JSON.stringify(safeUser))
    return { success: true }
  }

  // Đăng xuất
  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  // Cập nhật thông tin user
  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))

    // Cập nhật trong danh sách users
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const idx = users.findIndex(u => u.id === user.id)
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates }
      localStorage.setItem('users', JSON.stringify(users))
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth phải được dùng trong AuthProvider')
  }
  return context
}

// Component bảo vệ route - redirect về login nếu chưa đăng nhập
export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return children
}
