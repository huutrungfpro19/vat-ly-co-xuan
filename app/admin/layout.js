'use client'
import AdminSidebar from '../components/admin/AdminSidebar'
import { AdminRoute } from '../lib/auth'

export default function AdminLayout({ children }) {
  return (
    <AdminRoute>
      <div className="min-h-screen bg-navy-950">
        <AdminSidebar />
        <main className="lg:ml-64 min-h-screen bg-[#ede8e1] rounded-tl-none lg:rounded-tl-2xl">
          <div className="p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </AdminRoute>
  )
}
