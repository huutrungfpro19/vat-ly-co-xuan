// Dữ liệu mẫu - chạy 1 lần để tạo data demo
export function seedDemoData() {
  // Chỉ seed nếu chưa có data
  if (localStorage.getItem('demo_seeded')) return

  // Học sinh mẫu
  const demoStudents = [
    { id: 'demo-1', name: 'Nguyễn Văn An', email: 'an.nguyen@gmail.com', phone: '0901234567', password: '123456', school: 'THPT Nguyễn Thị Minh Khai', grade: '11', role: 'student', createdAt: '2024-09-15T08:00:00Z' },
    { id: 'demo-2', name: 'Trần Thị Bích', email: 'bich.tran@gmail.com', phone: '0912345678', password: '123456', school: 'THPT Lê Hồng Phong', grade: '12', role: 'student', createdAt: '2024-09-20T10:30:00Z' },
    { id: 'demo-3', name: 'Lê Minh Châu', email: 'chau.le@gmail.com', phone: '0923456789', password: '123456', school: 'THPT Trần Đại Nghĩa', grade: '11', role: 'student', createdAt: '2024-10-01T14:00:00Z' },
    { id: 'demo-4', name: 'Phạm Hoàng Duy', email: 'duy.pham@gmail.com', phone: '0934567890', password: '123456', school: 'THPT Nguyễn Thượng Hiền', grade: '10', role: 'student', createdAt: '2024-10-05T09:15:00Z' },
    { id: 'demo-5', name: 'Võ Thanh Hà', email: 'ha.vo@gmail.com', phone: '0945678901', password: '123456', school: 'THPT Gia Định', grade: '12', role: 'student', createdAt: '2024-10-10T16:45:00Z' },
    { id: 'demo-6', name: 'Đặng Quốc Hưng', email: 'hung.dang@gmail.com', phone: '0956789012', password: '123456', school: 'THPT Bùi Thị Xuân', grade: '11', role: 'student', createdAt: '2024-10-15T11:00:00Z' },
    { id: 'demo-7', name: 'Huỳnh Ngọc Linh', email: 'linh.huynh@gmail.com', phone: '0967890123', password: '123456', school: 'THPT Marie Curie', grade: '10', role: 'student', createdAt: '2024-10-20T13:30:00Z' },
    { id: 'demo-8', name: 'Bùi Thanh Tùng', email: 'tung.bui@gmail.com', phone: '0978901234', password: '123456', school: 'THPT Nguyễn Thị Minh Khai', grade: '12', role: 'student', createdAt: '2024-11-01T07:00:00Z' },
  ]

  // Bài học mẫu
  const demoLessons = [
    { id: 'lesson-1', title: 'Chương 1: Động học chất điểm - Chuyển động thẳng đều', order: 1, date: '2024-09-16', videoUrl: 'https://www.youtube.com/watch?v=example1', notes: '- Chuyển động thẳng đều: v = const\n- Phương trình: x = x₀ + v.t\n- Đồ thị x-t là đường thẳng\n- Đồ thị v-t là đường nằm ngang', homework: 'Bài 1-5 trang 20 SGK\nBài 1.1-1.5 SBT', published: true, createdAt: '2024-09-16T08:00:00Z' },
    { id: 'lesson-2', title: 'Chương 1: Chuyển động thẳng biến đổi đều', order: 2, date: '2024-09-23', videoUrl: 'https://www.youtube.com/watch?v=example2', notes: '- Gia tốc: a = Δv/Δt\n- v = v₀ + a.t\n- x = x₀ + v₀.t + ½.a.t²\n- v² - v₀² = 2a.s', homework: 'Bài 6-10 trang 25 SGK\nLàm thêm đề trắc nghiệm chương 1', published: true, createdAt: '2024-09-23T08:00:00Z' },
    { id: 'lesson-3', title: 'Chương 1: Rơi tự do', order: 3, date: '2024-09-30', videoUrl: '', notes: '- Rơi tự do là CĐ thẳng nhanh dần đều\n- g ≈ 9.8 m/s² (lấy g = 10)\n- v = g.t\n- h = ½.g.t²', homework: 'Ôn tập chương 1, chuẩn bị kiểm tra 15 phút', published: true, createdAt: '2024-09-30T08:00:00Z' },
    { id: 'lesson-4', title: 'Chương 2: Tổng hợp và phân tích lực', order: 4, date: '2024-10-07', videoUrl: 'https://www.youtube.com/watch?v=example4', notes: '- Quy tắc hình bình hành\n- Điều kiện cân bằng: ΣF = 0\n- Phân tích lực trên mặt phẳng nghiêng', homework: 'Bài 1-4 trang 58 SGK', published: true, createdAt: '2024-10-07T08:00:00Z' },
    { id: 'lesson-5', title: 'Chương 2: Ba định luật Newton', order: 5, date: '2024-10-14', videoUrl: '', notes: '- ĐL I: Quán tính\n- ĐL II: F = m.a\n- ĐL III: Phản lực', homework: '', published: false, createdAt: '2024-10-14T08:00:00Z' },
  ]

  // Bài viết mẫu
  const demoPosts = [
    { id: 'post-1', title: 'Thông báo lịch học tháng 10', category: 'thong-bao', excerpt: 'Lịch học tháng 10 có một số thay đổi, các em lưu ý nhé!', content: 'Chào các em,\n\nTháng 10 lớp mình sẽ có một số thay đổi về lịch học:\n\n- Tuần 1 (7/10): Học bình thường\n- Tuần 2 (14/10): Nghỉ lễ, không có buổi học\n- Tuần 3 (21/10): Học bù vào thứ 3 thay vì thứ 7\n- Tuần 4 (28/10): Kiểm tra giữa kỳ\n\nCác em nhớ ôn bài kỹ nhé!\n\nCô Xuân', published: true, createdAt: '2024-10-01T08:00:00Z' },
    { id: 'post-2', title: '5 mẹo giải nhanh bài tập Động lực học', category: 'meo-hoc', excerpt: 'Những mẹo giúp giải bài tập Động lực học nhanh và chính xác', content: 'Các em thân mến,\n\nHôm nay cô chia sẻ 5 mẹo giải nhanh:\n\n1. Luôn vẽ hình và phân tích lực trước\n2. Chọn hệ trục tọa độ hợp lý (thường theo phương chuyển động)\n3. Áp dụng ĐL II Newton theo từng trục\n4. Kiểm tra đơn vị sau khi tính\n5. Thử lại với giá trị đặc biệt\n\nChúc các em học tốt!', published: true, createdAt: '2024-10-15T10:00:00Z' },
    { id: 'post-3', title: 'Kết quả kiểm tra giữa kỳ - Lớp 11A', category: 'tin-tuc', excerpt: 'Điểm kiểm tra giữa kỳ đã có, các em xem tại trang Bảng điểm', content: 'Điểm kiểm tra giữa kỳ đã được cập nhật.\n\nCác em đăng nhập vào trang Bảng điểm để xem chi tiết.\n\nĐiểm trung bình lớp: 7.2\nĐiểm cao nhất: 9.5\n\nNhìn chung các em làm tốt phần trắc nghiệm, cần cải thiện thêm phần tự luận.\n\nCô Xuân', published: true, createdAt: '2024-11-01T14:00:00Z' },
  ]

  // Merge với data hiện có (không ghi đè)
  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
  const mergedUsers = [...existingUsers, ...demoStudents.filter(d => !existingUsers.find(u => u.id === d.id))]
  localStorage.setItem('users', JSON.stringify(mergedUsers))

  const existingLessons = JSON.parse(localStorage.getItem('admin_lessons') || '[]')
  const mergedLessons = [...existingLessons, ...demoLessons.filter(d => !existingLessons.find(l => l.id === d.id))]
  localStorage.setItem('admin_lessons', JSON.stringify(mergedLessons))

  const existingPosts = JSON.parse(localStorage.getItem('admin_posts') || '[]')
  const mergedPosts = [...existingPosts, ...demoPosts.filter(d => !existingPosts.find(p => p.id === d.id))]
  localStorage.setItem('admin_posts', JSON.stringify(mergedPosts))

  localStorage.setItem('demo_seeded', 'true')
}
