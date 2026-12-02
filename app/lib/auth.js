'use client'
import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const AuthContext = createContext(null)

// Admin account mặc định
const ADMIN_ACCOUNTS = [
  { email: 'admin@vatlyco xuan.com', password: 'admin123' },
  { email: 'coxuan@gmail.com', password: 'coxuan123' }
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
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

  // Đăng ký tài khoản mới (học sinh)
  const register = (userData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    const exists = users.find(u => u.email === userData.email)
    if (exists) {
      return { success: false, error: 'Email đã được đăng ký' }
    }

    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      phone: userData.phone,
      password: userData.password,
      email: userData.email || '',
      school: userData.school || '',
      grade: userData.grade || '11',
      parentPhone: userData.parentPhone || '',
      role: 'student',
      avatar: null,
      createdAt: new Date().toISOString()
    }

    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    const { password, ...safeUser } = newUser
    setUser(safeUser)
    localStorage.setItem('user', JSON.stringify(safeUser))

    return { success: true }
  }

  // Đăng nhập (hỗ trợ cả admin và học sinh)
  const login = (email, password) => {
    // Kiểm tra admin trước
    const adminMatch = ADMIN_ACCOUNTS.find(a => a.email === email && a.password === password)
    if (adminMatch) {
      const adminUser = {
        id: 'admin-1',
        name: 'Cô Xuân',
        email: adminMatch.email,
        role: 'admin',
        createdAt: new Date().toISOString()
      }
      setUser(adminUser)
      localStorage.setItem('user', JSON.stringify(adminUser))
      return { success: true, role: 'admin' }
    }

    // Kiểm tra học sinh
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)

    if (!found) {
      return { success: false, error: 'Email hoặc mật khẩu không đúng' }
    }

    const { password: pw, ...safeUser } = found
    safeUser.role = safeUser.role || 'student'
    setUser(safeUser)
    localStorage.setItem('user', JSON.stringify(safeUser))
    return { success: true, role: safeUser.role }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))

    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const idx = users.findIndex(u => u.id === user.id)
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates }
      localStorage.setItem('users', JSON.stringify(users))
    }
  }

  const isAdmin = user?.role === 'admin'

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, updateUser, isAdmin }}>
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

// Bảo vệ route học sinh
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
      <div className="min-h-screen flex items-center justify-center bg-[#ede8e1]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-navy-400">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (!user) return null
  return children
}

// Bảo vệ route admin
export function AdminRoute({ children }) {
  const { user, loading, isAdmin } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login')
      } else if (!isAdmin) {
        router.push('/hoc-tap')
      }
    }
  }, [user, loading, isAdmin, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#ede8e1]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-navy-400">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (!user || !isAdmin) return null
  return children
}
