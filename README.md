# 📚 PTIT Bookstore - Fullstack Book Management System

![PTIT Bookstore](https://img.shields.io/badge/PTIT-Bookstore-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-336791?style=for-the-badge&logo=postgresql)

> Hệ thống quản lý nhà sách hiện đại dành riêng cho sinh viên PTIT 

---

## ✨ Tính năng nổi bật

### 🛍️ Dành cho khách hàng
- **Duyệt sách** - Khám phá hàng trăm đầu sách từ lập trình đến kỹ năng mềm
- **Tìm kiếm thông minh** - Tìm sách theo tên, tác giả, danh mục
- **Giỏ hàng** - Thêm sách và quản lý đơn hàng dễ dàng
- **Thanh toán trực tuyến** - Xử lý đơn hàng nhanh chóng
- **Chat AI** - Trợ lý ảo tư vấn sách thông minh (Gemini AI)

### 🔐 Hệ thống xác thực
- Đăng ký/Đăng nhập với JWT
- Phân quyền User/Admin
- Bảo mật mật khẩu với bcryptjs

### 👨‍💼 Dành cho Admin
- **Quản lý sách** - Thêm/Sửa/Xóa sách
- **Quản lý đơn hàng** - Xem và cập nhật trạng thái đơn hàng
- **Thống kê** - Theo dõi doanh thu và lượt bán

---

## 🏗️ Công nghệ sử dụng

### Backend
Node.js + Express.js
├── PostgreSQL (Database)
├── JWT (Authentication)
├── bcryptjs (Password hashing)
├── Google Gemini AI (Chatbot)
└── CORS (Cross-origin resource sharing)

### Frontend
React + Vite
├── Axios (HTTP Client)
├── React Router (Routing)
├── Context API (State management)
└── Modern CSS (Responsive design)

---
## 🚀 Hướng dẫn cài đặt
### Yêu cầu hệ thống
- Node.js v18+
- PostgreSQL v15+
- npm/yarn
- Git
### 1. Clone repository
```bash
git clone https://github.com/DinhVietChien1108/ptit-bookstore-fullstack.git
cd ptit-bookstore-fullstack
2. Cài đặt Backend
cd backend
npm install
Tạo file .env trong thư mục backend:

PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=your_password
PGDATABASE=bookstore
JWT_SECRET=ptit_bookstore_secret_key_2024
GEMINI_API_KEY=your_gemini_api_key
PORT=5003
3. Thiết lập Database
Mở pgAdmin 4 hoặc psql, chạy các lệnh SQL:

CREATE DATABASE bookstore;

-- Kết nối vào database bookstore và chạy:
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255),
  price INTEGER,
  category VARCHAR(100),
  description TEXT,
  image_url TEXT,
  read_trial TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  total INTEGER,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  book_id INTEGER REFERENCES books(id),
  quantity INTEGER,
  price INTEGER
);

CREATE TABLE logs (
  id SERIAL PRIMARY KEY,
  action VARCHAR(100),
  details TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
4. Seed dữ liệu mẫu
node src/seed.js
5. Chạy Backend
node src/server.js
# Backend chạy tại: http://localhost:5003
6. Cài đặt Frontend
cd ../frontend
npm install
npm run dev
# Frontend chạy tại: http://localhost:5173
🔑 Tài khoản mặc định
Admin
Email: admin@ptit.edu.vn
Password: admin123
User test
Email: chien.dv@student.ptit.edu.vn
Password: 123456
📁 Cấu trúc dự án
ptit-bookstore-fullstack/
├── backend/
│   ├── src/
│   │   ├── server.js          # Main server file
│   │   └── seed.js            # Database seeding
│   ├── db.js                  # PostgreSQL connection
│   ├── .env                   # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ChatAI.jsx      # AI Chat component
    │   │   └── ...
    │   ├── api/
    │   │   └── client.js      # Axios client
    │   └── App.jsx
    ├── vite.config.js          # Vite configuration
    └── package.json
🎯 API Endpoints
Auth
POST /api/register - Đăng ký tài khoản
POST /api/login - Đăng nhập
Books
GET /api/books - Lấy danh sách sách
GET /api/books/:id - Chi tiết sách
POST /api/books - Thêm sách (Admin)
PUT /api/books/:id - Sửa sách (Admin)
DELETE /api/books/:id - Xóa sách (Admin)
Orders
POST /api/orders - Tạo đơn hàng
GET /api/orders - Lấy đơn hàng user
GET /api/admin/orders - Lấy tất cả đơn hàng (Admin)
Chat
POST /api/chat - Chat với AI (Yêu cầu đăng nhập)
🌟 Tính năng đang phát triển
not done
Tích hợp thanh toán VNPay/MoMo
not done
Xem preview sách (Read trial)
not done
Đánh giá và bình luận sách
not done
Gợi ý sách bằng Machine Learning
not done
Mobile App (React Native)
👨‍💻 Tác giả
Đinh Viết Chiến - Sinh viên PTIT

GitHub: @DinhVietChien1108
Email: chien.dv@student.ptit.edu.vn
📝 Giấy phép
Dự án được phát triển phục vụ mục đích học tập tại Học viện Công nghệ Bưu chính Viễn thông (PTIT).