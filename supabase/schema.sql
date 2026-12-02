-- =============================================
-- LỚP VẬT LÝ CÔ XUÂN - DATABASE SCHEMA
-- =============================================

-- Bảng học sinh
CREATE TABLE students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  email TEXT,
  school TEXT,
  class TEXT,
  grade TEXT DEFAULT 'Lớp 12',
  parent_name TEXT,
  parent_phone TEXT,
  avatar_url TEXT,
  join_date DATE DEFAULT CURRENT_DATE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bảng buổi học
CREATE TABLE lessons (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  grade TEXT DEFAULT 'Lớp 12',
  lesson_date DATE NOT NULL,
  video_url TEXT,
  notes TEXT,
  homework JSONB DEFAULT '[]',
  sort_order INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bảng điểm
CREATE TABLE scores (
  id SERIAL PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  test_name TEXT NOT NULL,
  test_type TEXT CHECK (test_type IN ('15 phút', '1 tiết', 'Giữa kỳ', 'Cuối kỳ', 'Thi thử')),
  score DECIMAL(3,1) CHECK (score >= 0 AND score <= 10),
  test_date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bảng học phí
CREATE TABLE tuition (
  id SERIAL PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  month TEXT NOT NULL,
  amount INT DEFAULT 1000000,
  status TEXT CHECK (status IN ('paid', 'pending', 'overdue')) DEFAULT 'pending',
  paid_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bảng nhận xét (cho landing page)
CREATE TABLE testimonials (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT,
  content TEXT NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- DỮ LIỆU MẪU
-- =============================================

INSERT INTO students (full_name, phone, email, school, class, grade, parent_name, parent_phone)
VALUES ('Nguyễn Văn A', '0123456789', 'nguyenvana@gmail.com', 'THPT Nguyễn Thượng Hiền', '12A1', 'Lớp 12', 'Nguyễn Văn B', '0987654321');

INSERT INTO testimonials (name, role, content, rating) VALUES
('Nguyễn Thị Hà', 'Phụ huynh học sinh lớp 12', 'Con tôi từ 5 điểm Vật Lý lên 8.5 sau 3 tháng học với cô Xuân.', 5),
('Trần Minh Đức', 'Học sinh lớp 12 - 9.6 điểm thi THPT', 'Cô Xuân dạy rất tâm huyết. Nhờ cô mà em hiểu được bản chất Vật Lý.', 5),
('Lê Văn Hùng', 'Phụ huynh học sinh lớp 11', 'Rất hài lòng với chất lượng giảng dạy và hệ thống theo dõi điểm số.', 5),
('Phạm Thị Mai', 'Học sinh lớp 11 - Giải Nhì HSG TP', 'Em đã đạt giải Nhì HSG thành phố nhờ được cô hướng dẫn.', 5);
