# PTIT Bookstore - Hướng dẫn cài đặt chi tiết

## Yêu cầu hệ thống
- Node.js (v18 trở lên)
- PostgreSQL (v14 trở lên)
- npm hoặc yarn

## Bước 1: Cài đặt PostgreSQL

### Windows:
1. Tải PostgreSQL từ: https://www.postgresql.org/download/windows/
2. Trong quá trình cài đặt, nhớ mật khẩu cho user `postgres` (ví dụ: `123456`)
3. Cổng mặc định là `5432`

### Sau khi cài đặt, tạo database:
Mở `pgAdmin` hoặc `psql` và chạy:
```sql
CREATE DATABASE bookstore;
```

Hoặc từ command line:
```bash
psql -U postgres
CREATE DATABASE bookstore;
\q
```

## Bước 2: Cấu hình Backend

```bash
cd "D:/VietChien/OneDrive - ptit.edu.vn/Desktop/CODE CODE/ptit-bookstore/ptit-bookstore-fullstack-main/backend"
npm install
```

Sau khi cài xong, mở file `.env` và sửa thông tin kết nối PostgreSQL:
```
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=mật_khẩu_postgres_của_bạn
PGDATABASE=bookstore
JWT_SECRET=ptit_bookstore_secret_key_2024
GEMINI_API_KEY=AIzaSyDsU5lANpzw_uepgbiWXJXfryFOdEoiFa8
PORT=5000
```

## Bước 3: Tạo bảng (Schema) và Nạp dữ liệu mẫu

Chạy file schema.sql để tạo các bảng:
```bash
cd "D:/VietChien/OneDrive - ptit.edu.vn/Desktop/CODE CODE/ptit-bookstore/ptit-bookstore-fullstack-main/backend"
psql -U postgres -d bookstore -f schema.sql
```

Sau đó nạp dữ liệu sách mẫu:
```bash
node src/seed.js
```

## Bước 4: Cấu hình Frontend

Mở terminal mới:
```bash
cd "D:/VietChien/OneDrive - ptit.edu.vn/Desktop/CODE CODE/ptit-bookstore/ptit-bookstore-fullstack-main/frontend"
npm install
```

## Bước 5: Chạy dự án

### Terminal 1 - Backend:
```bash
cd "D:/VietChien/OneDrive - ptit.edu.vn/Desktop/CODE CODE/ptit-bookstore/ptit-bookstore-fullstack-main/backend"
npm run dev
```

### Terminal 2 - Frontend:
```bash
cd "D:/VietChien/OneDrive - ptit.edu.vn/Desktop/CODE CODE/ptit-bookstore/ptit-bookstore-fullstack-main/frontend"
npm run dev
```

## Bước 6: Truy cập ứng dụng

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Tài khoản đăng nhập

### Admin:
- Email: `admin@ptit.edu.vn`
- Mật khẩu: `admin123`

### User thường (tự động tạo khi chạy seed):
- Email: `chien.dv@student.ptit.edu.vn`
- Mật khẩu: `123456`

Hoặc đăng ký tài khoản mới tại http://localhost:5173/register

## Tính năng

1. **Đăng ký/Đăng nhập** - Xác thực JWT
2. **Xem danh sách sách** - Lọc theo thể loại, tìm kiếm
3. **Chi tiết sách** - Xem thông tin, đọc thử chương 1
4. **Giỏ hàng** - Thêm, sửa số lượng, xóa sản phẩm
5. **Đặt hàng** - Nhập thông tin giao hàng
6. **Lịch sử đơn hàng** - Xem các đơn hàng đã đặt
7. **Chat AI** - Tư vấn sách bằng Gemini AI
8. **Admin Dashboard** - Quản lý sách, xem đơn hàng, thống kê

## Cấu trúc API

### Auth:
- POST `/api/register` - Đăng ký
- POST `/api/login` - Đăng nhập
- GET `/api/me` - Lấy thông tin user hiện tại

### Books:
- GET `/api/books` - Lấy tất cả sách
- GET `/api/books/:id` - Chi tiết sách
- POST `/api/books` - Thêm sách (Admin)
- PUT `/api/books/:id` - Sửa sách (Admin)
- DELETE `/api/books/:id` - Xóa sách (Admin)

### Orders:
- POST `/api/orders` - Tạo đơn hàng
- GET `/api/orders/my` - Lịch sử đơn hàng user
- GET `/api/orders` - Tất cả đơn hàng (Admin)

### AI & Stats:
- POST `/api/chat` - Chat với AI
- GET `/api/stats` - Thống kê (Admin)

## Xử lý lỗi thường gặp

### Lỗi kết nối PostgreSQL:
- Kiểm tra PostgreSQL đã chạy chưa: mở Task Manager → xem có `postgres.exe` không
- Kiểm tra mật khẩu trong file `.env` đã đúng chưa
- Kiểm tra database `bookstore` đã được tạo chưa

### Lỗi port đã được sử dụng:
- Đổi PORT trong file `.env` (ví dụ: PORT=5001)
- Hoặc tắt process đang chiếm port 5000

### Lỗi Frontend không gọi được API:
- Kiểm tra Backend đã chạy trên port 5000 chưa
- Kiểm tra CORS đã được cấu hình đúng trong server.js
