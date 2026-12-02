export default function ProfilePage() {
  const student = {
    name: 'Nguyễn Văn A',
    phone: '0123456789',
    email: 'nguyenvana@gmail.com',
    school: 'THPT Nguyễn Thượng Hiền',
    class: '12A1',
    grade: 'Lớp 12',
    parentName: 'Nguyễn Văn B',
    parentPhone: '0987654321',
    joinDate: '01/09/2024',
  }

  const fields = [
    { label: 'Họ và tên', value: student.name, icon: '👤' },
    { label: 'Số điện thoại', value: student.phone, icon: '📱' },
    { label: 'Email', value: student.email, icon: '📧' },
    { label: 'Trường', value: student.school, icon: '🏫' },
    { label: 'Lớp', value: student.class, icon: '📚' },
    { label: 'Khóa học', value: student.grade, icon: '📖' },
    { label: 'Phụ huynh', value: student.parentName, icon: '👨‍👩‍👦' },
    { label: 'SĐT phụ huynh', value: student.parentPhone, icon: '📞' },
    { label: 'Ngày tham gia', value: student.joinDate, icon: '📅' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900 mb-6">👤 Thông tin cá nhân</h1>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b text-center">
          <div className="w-24 h-24 mx-auto bg-primary-100 rounded-full flex items-center justify-center text-5xl mb-4">
            👨‍🎓
          </div>
          <h2 className="text-xl font-bold text-navy-900">{student.name}</h2>
          <p className="text-navy-400">{student.school} - {student.class}</p>
        </div>

        <div className="divide-y">
          {fields.map((f, i) => (
            <div key={i} className="flex items-center px-6 py-4">
              <span className="text-xl mr-4">{f.icon}</span>
              <div className="flex-1">
                <p className="text-sm text-navy-400">{f.label}</p>
                <p className="font-medium text-navy-900">{f.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-sm text-gray-400 mt-6">
        Liên hệ cô Xuân để cập nhật thông tin: 0123 456 789
      </p>
    </div>
  )
}
