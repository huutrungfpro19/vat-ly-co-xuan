'use client'
import Sidebar from '../components/Sidebar'
import { ProtectedRoute } from '../lib/auth'

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Sidebar />
        <main className="lg:ml-64 p-6 pt-16 lg:pt-6">{children}</main>
      </div>
    </ProtectedRoute>
  )
}
