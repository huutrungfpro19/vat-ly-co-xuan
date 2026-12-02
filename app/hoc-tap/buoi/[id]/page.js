'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function LessonDetail({ params }) {
  const [showAnswer, setShowAnswer] = useState({})

  const lesson = {
    id: params.id,
    title: 'Dao động điều hòa - Phần 1',
    date: '28/11/2024',
    videoUrl: null,
    notes: `
## Tóm tắt lý thuyết

### 1. Định nghĩa
Dao động điều hòa là dao động mà li độ của vật là một hàm cosin (hay sin) của thời gian.

### 2. Phương trình
**x = A.cos(ωt + φ)**

Trong đó:
- **x**: li độ (cm hoặc m)
- **A**: biên độ dao động (A > 0)
- **ω**: tần số góc (rad/s)
- **(ωt + φ)**: pha dao động
- **φ**: pha ban đầu (rad)

### 3. Các đại lượng
- Chu kỳ: **T = 2π/ω** (s)
- Tần số: **f = 1/T = ω/2π** (Hz)
- Vận tốc: **v = -Aω.sin(ωt + φ)**
- Gia tốc: **a = -Aω².cos(ωt + φ) = -ω²x**
    `,
    homework: [
      {
        id: 1,
        question: 'Một vật dao động điều hòa với biên độ A = 5cm, chu kỳ T = 2s. Tính tần số góc ω.',
        answer: 'ω = 2π/T = 2π/2 = π (rad/s) ≈ 3.14 rad/s',
      },
      {
        id: 2,
        question: 'Vật dao động điều hòa có phương trình x = 4cos(2πt + π/3) cm. Xác định biên độ, tần số góc, pha ban đầu.',
        answer: 'A = 4 cm, ω = 2π rad/s, φ = π/3 rad. Chu kỳ T = 2π/ω = 1s, tần số f = 1 Hz.',
      },
      {
        id: 3,
        question: 'Một vật dao động với phương trình x = 3cos(4t) cm. Tính vận tốc cực đại của vật.',
        answer: 'v_max = Aω = 3 × 4 = 12 cm/s',
      },
    ],
  }

  return (
    <div>
      <div className="mb-6">
        <Link href="/hoc-tap" className="text-primary-600 hover:underline text-sm">
          ← Quay lại danh sách
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm mb-6">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-gray-900">{lesson.title}</h1>
          <p className="text-sm text-gray-500">📅 {lesson.date} • Buổi {lesson.id}</p>
        </div>

        <div className="p-6">
          <div className="bg-gray-900 rounded-xl aspect-video flex items-center justify-center mb-6">
            <div className="text-center text-gray-400">
              <div className="text-6xl mb-4">🎬</div>
              <p>Video bài giảng sẽ được cập nhật tại đây</p>
            </div>
          </div>

          <div className="prose max-w-none">
            <h2 className="text-lg font-bold text-gray-900 mb-4">📝 Ghi chú bài giảng</h2>
            <div className="bg-gray-50 rounded-lg p-6 whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
              {lesson.notes}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-lg font-bold text-gray-900">📝 Bài tập về nhà</h2>
        </div>
        <div className="divide-y">
          {lesson.homework.map((hw) => (
            <div key={hw.id} className="p-6">
              <p className="font-medium text-gray-900 mb-3">
                <span className="text-primary-600 font-bold">Câu {hw.id}:</span> {hw.question}
              </p>
              <button
                onClick={() => setShowAnswer({ ...showAnswer, [hw.id]: !showAnswer[hw.id] })}
                className="text-sm text-primary-600 hover:underline"
              >
                {showAnswer[hw.id] ? '🔼 Ẩn đáp án' : '🔽 Xem đáp án'}
              </button>
              {showAnswer[hw.id] && (
                <div className="mt-3 bg-green-50 text-green-800 p-4 rounded-lg text-sm">
                  ✅ {hw.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
