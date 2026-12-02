'use client'
import { useAuth } from '../lib/auth'
import { useState } from 'react'

export default function HocPhi() {
  const { user } = useAuth()
  
  const tuitionItems = [
    { subject: 'Vật Lý', amount: 500000, paid: true, color: 'bg-primary-600' },
    { subject: 'Toán', amount: 400000, paid: true, color: 'bg-blue-600' },
    { subject: 'Hóa Học', amount: 450000, paid: false, color: 'bg-orange-500' },
  ]

  const totalAmount = tuitionItems.reduce((s, i) => s + i.amount, 0)
  const paidAmount = tuitionItems.filter(i => i.paid).reduce((s, i) => s + i.amount, 0)
  const remainingAmount = totalAmount - paidAmount

  const formatMoney = (n) => n.toLocaleString('vi-VN') + 'đ'

  const bankInfo = {
    bank: 'Vietcombank',
    account: '1234567890',
    name: 'NGUYEN THI XUAN',
    content: `HP ${user?.name || 'HocSinh'} T12`,
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-navy-900 mb-6">Học phí</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="text-xs text-navy-400 mb-1">Tổng học phí</div>
          <div className="text-xl font-bold text-navy-900">{formatMoney(totalAmount)}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="text-xs text-navy-400 mb-1">Đã thanh toán</div>
          <div className="text-xl font-bold text-green-600">{formatMoney(paidAmount)}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="text-xs text-navy-400 mb-1">Còn lại</div>
          <div className="text-xl font-bold text-red-500">{formatMoney(remainingAmount)}</div>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-6">
        {/* Left: subject list */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="font-semibold text-navy-900 text-sm">Chi tiết theo môn</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {tuitionItems.map((item, i) => (
                <div key={i} className="flex items-center px-5 py-4">
                  <div className={`w-3 h-3 rounded-full ${item.color} mr-3 flex-shrink-0`} />
                  <div className="flex-1">
                    <div className="font-medium text-navy-900 text-sm">{item.subject}</div>
                    <div className="text-xs text-navy-400">Tháng 12/2024</div>
                  </div>
                  <div className="text-right mr-4">
                    <div className="font-semibold text-navy-900 text-sm">{formatMoney(item.amount)}</div>
                  </div>
                  {item.paid ? (
                    <div className="flex items-center space-x-1 bg-green-50 text-green-600 px-2.5 py-1 rounded-full">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      <span className="text-xs font-medium">Đã nộp</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1 bg-red-50 text-red-500 px-2.5 py-1 rounded-full">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01" /></svg>
                      <span className="text-xs font-medium">Chưa nộp</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Deadline notice */}
          {remainingAmount > 0 && (
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start space-x-3">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
              </div>
              <div>
                <p className="font-medium text-amber-800 text-sm">Hạn nộp: 15/12/2024</p>
                <p className="text-xs text-amber-600 mt-0.5">Vui lòng thanh toán trước hạn để tránh gián đoạn lớp học</p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Payment info + QR */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="font-semibold text-navy-900 text-sm">Thanh toán</h3>
            </div>
            <div className="p-5">
              {/* QR placeholder */}
              <div className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center mb-4">
                <div className="w-36 h-36 bg-white border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center mb-3">
                  <div className="text-center">
                    <svg className="w-10 h-10 text-gray-300 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
                    <span className="text-[10px] text-gray-400">QR Code</span>
                  </div>
                </div>
                <p className="text-xs text-navy-400 text-center">Quét mã QR để thanh toán nhanh</p>
              </div>

              {/* Bank details */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-navy-400">Ngân hàng</span>
                  <span className="text-sm font-medium text-navy-900">{bankInfo.bank}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-navy-400">Số tài khoản</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-navy-900 font-mono">{bankInfo.account}</span>
                    <button
                      onClick={() => navigator.clipboard?.writeText(bankInfo.account)}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-navy-400">Chủ TK</span>
                  <span className="text-sm font-medium text-navy-900">{bankInfo.name}</span>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <span className="text-xs text-navy-400 block mb-1">Nội dung CK</span>
                  <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                    <span className="text-sm font-medium text-primary-700 font-mono">{bankInfo.content}</span>
                    <button
                      onClick={() => navigator.clipboard?.writeText(bankInfo.content)}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
