const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const pool = require('../db');

const app = express();

// --- Cấu hình AI Gemini ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyDsU5lANpzw_uepgbiWXJXfryFOdEoiFa8");

// --- Middleware ---
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// --- Middleware xác thực ---
function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Bạn cần đăng nhập." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "ptit_bookstore_secret_key_2024");
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token không hợp lệ hoặc đã hết hạn." });
  }
}

function adminRequired(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Chỉ admin mới có quyền thực hiện thao tác này." });
  }
  next();
}

// --- API AUTH ---

// Đăng ký
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Vui lòng điền đầy đủ thông tin." });
  }

  try {
    const userCheck = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ message: "Email đã được sử dụng." });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const result = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
      [name, email, hashedPassword, 'user']
    );

    const user = result.rows[0];
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || "ptit_bookstore_secret_key_2024",
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error("❌ [REGISTER ERROR]:", err);
    res.status(500).json({ message: "Lỗi server khi đăng ký." });
  }
});

// Đăng nhập
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Vui lòng nhập email và mật khẩu." });
  }

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: "Sai tài khoản hoặc mật khẩu!" });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || "ptit_bookstore_secret_key_2024",
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error("❌ [LOGIN ERROR]:", err);
    res.status(500).json({ message: "Lỗi server khi đăng nhập." });
  }
});

// Lấy thông tin user hiện tại
app.get('/api/me', authRequired, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
      [req.user.userId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Lỗi lấy thông tin user." });
  }
});

// --- API BOOKS ---

// Lấy danh sách sách
app.get('/api/books', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error('Books API error:', err);
    res.status(500).json({ message: "Lỗi lấy dữ liệu sách", error: err.message });
  }
});

// Lấy chi tiết sách
app.get('/api/books/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sách." });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "ID sách không hợp lệ" });
  }
});

// Thêm sách mới (Admin)
app.post('/api/books', authRequired, adminRequired, async (req, res) => {
  const { title, author, price, category, description, image_url, read_trial } = req.body;

  if (!title || !author || !price) {
    return res.status(400).json({ message: "Vui lòng điền đầy đủ thông tin sách." });
  }

  try {
    const result = await pool.query(
      'INSERT INTO books (title, author, price, category, description, image_url, read_trial) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [title, author, price, category, description, image_url, read_trial]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi thêm sách." });
  }
});

// Cập nhật sách (Admin)
app.put('/api/books/:id', authRequired, adminRequired, async (req, res) => {
  const { title, author, price, category, description, image_url, read_trial } = req.body;

  try {
    const result = await pool.query(
      'UPDATE books SET title=$1, author=$2, price=$3, category=$4, description=$5, image_url=$6, read_trial=$7 WHERE id=$8 RETURNING *',
      [title, author, price, category, description, image_url, read_trial, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sách." });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi cập nhật sách." });
  }
});

// Xóa sách (Admin)
app.delete('/api/books/:id', authRequired, adminRequired, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM books WHERE id=$1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sách." });
    }
    res.json({ message: "Xóa sách thành công." });
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi xóa sách." });
  }
});

// --- API ORDERS ---

// Tạo đơn hàng
app.post('/api/orders', authRequired, async (req, res) => {
  const { items, total, customer_name, customer_phone, customer_address } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Giỏ hàng trống." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total, customer_name, customer_phone, customer_address) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.user.userId, total, customer_name, customer_phone, customer_address]
    );

    const order = orderResult.rows[0];

    for (const item of items) {
      await client.query(
        'INSERT INTO order_items (order_id, book_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [order.id, item.id, item.quantity, item.price]
      );
    }

    await client.query('COMMIT');
    res.json({ message: "Đặt hàng thành công!", orderId: order.id });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("❌ [ORDER ERROR]:", err);
    res.status(500).json({ message: "Lỗi khi tạo đơn hàng." });
  } finally {
    client.release();
  }
});

// Lấy lịch sử đơn hàng của user
app.get('/api/orders/my', authRequired, async (req, res) => {
  try {
    const ordersResult = await pool.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.userId]
    );

    const orders = ordersResult.rows;

    for (let order of orders) {
      const itemsResult = await pool.query(
        `SELECT oi.*, b.title, b.author, b.image_url
         FROM order_items oi
         LEFT JOIN books b ON oi.book_id = b.id
         WHERE oi.order_id = $1`,
        [order.id]
      );
      order.items = itemsResult.rows;
    }

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Lỗi lấy lịch sử đơn hàng." });
  }
});

// Lấy tất cả đơn hàng (Admin)
app.get('/api/orders', authRequired, adminRequired, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.*, u.name as user_name, u.email as user_email
       FROM orders o
       LEFT JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Lỗi lấy danh sách đơn hàng." });
  }
});

// --- API CHAT AI ---

app.post('/api/chat', async (req, res) => {
  const { message, bookList } = req.body;

  console.log(`\n📩 [NEW MESSAGE]: ${message}`);

  try {
    // Tạm thời trả lời tự động không cần AI
    const contextBooks = bookList?.map(b => `- ${b.title} (${b.category}) - ${b.author}`).join('\n') || "Hiện chưa có sách";

    let aiResponse = `Cảm ơn bạn đã hỏi về "${message}". `;

    if (message.toLowerCase().includes("lập trình") || message.toLowerCase().includes("code")) {
      const lapTrinhBooks = bookList?.filter(b => b.category?.toLowerCase().includes("lap") || b.category?.toLowerCase().includes("frontend"));
      if (lapTrinhBooks?.length > 0) {
        aiResponse += `Tôi đề xuất bạn xem các cuốn sách lập trình sau: ${lapTrinhBooks.map(b => b.title).join(", ")}. `;
      }
    }

    aiResponse += `Bạn có thể xem danh sách sách ở trên và chọn cho mình một cuốn phù hợp nhé!`;

    // Lưu vào PostgreSQL
    await pool.query(
      'INSERT INTO logs (action, details) VALUES ($1, $2)',
      ['USER_CHAT', `KHÁCH: ${message} | AI: ${aiResponse}`]
    );

    res.json({ reply: aiResponse });
  } catch (err) {
    console.error("❌ [AI ERROR]:", err.message);
    res.status(500).json({
      message: "Hệ thống AI đang bận tí, bạn đợi chút nhé!",
      error: err.message
    });
  }
});

// --- API STATS (Admin) ---

// Thống kê
app.get('/api/stats', authRequired, adminRequired, async (req, res) => {
  try {
    const totalBooks = await pool.query('SELECT COUNT(*) FROM books');
    const totalUsers = await pool.query("SELECT COUNT(*) FROM users WHERE role = 'user'");
    const totalOrders = await pool.query("SELECT COUNT(*) FROM orders");
    const totalRevenue = await pool.query("SELECT COALESCE(SUM(total), 0) as revenue FROM orders");

    res.json({
      books: parseInt(totalBooks.rows[0].count),
      users: parseInt(totalUsers.rows[0].count),
      orders: parseInt(totalOrders.rows[0].count),
      revenue: parseInt(totalRevenue.rows[0].revenue)
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi lấy thống kê." });
  }
});

// --- Khoi dong Server ---
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`\n🚀 [SERVER] Dang chay tai: http://localhost:${PORT}`);
  console.log(`👉 Cho doi tin nhan tu Chien...`);
});
