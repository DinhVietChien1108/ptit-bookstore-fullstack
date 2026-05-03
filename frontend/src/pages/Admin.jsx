import { useEffect, useState } from "react";
import client from "../api/client";

export default function Admin() {
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ books: 0, users: 0, orders: 0, revenue: 0 });
  const [form, setForm] = useState({ title: "", author: "", category: "", price: "", image_url: "", description: "", read_trial: "" });
  const [editingId, setEditingId] = useState(null);
  const [activeTab, setActiveTab] = useState('books');

  async function loadData() {
    try {
      const [booksRes, ordersRes, statsRes] = await Promise.all([
        client.get("/books"),
        client.get("/orders"),
        client.get("/stats")
      ]);
      setBooks(booksRes.data);
      setOrders(ordersRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error("Lỗi tải dữ liệu admin:", err);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function changeField(field, value) {
    setForm({ ...form, [field]: value });
  }

  async function submitBook(event) {
    event.preventDefault();
    try {
      if (editingId) {
        await client.put(`/books/${editingId}`, form);
      } else {
        await client.post("/books", form);
      }
      setForm({ title: "", author: "", category: "", price: "", image_url: "", description: "", read_trial: "" });
      setEditingId(null);
      loadData();
    } catch (err) {
      alert("Lỗi: " + (err.response?.data?.message || "Không thể lưu sách"));
    }
  }

  function editBook(book) {
    setEditingId(book.id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category || "",
      price: book.price,
      image_url: book.image_url || "",
      description: book.description || "",
      read_trial: book.read_trial || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteBook(id) {
    if (!confirm("Bạn có chắc muốn xóa cuốn sách này?")) return;
    try {
      await client.delete(`/books/${id}`);
      loadData();
    } catch (err) {
      alert("Lỗi xóa sách");
    }
  }

  return (
    <section style={{ padding: '40px 0' }}>
      <div className="container">
        <div className="admin-header" style={{ marginBottom: '30px' }}>
          <div>
            <p className="eyebrow">Admin Dashboard</p>
            <h1>Quản Lý Bookstore</h1>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
          {[
            { label: 'Sách', value: stats.books, color: '#3b82f6' },
            { label: 'Người dùng', value: stats.users, color: '#10b981' },
            { label: 'Đơn hàng', value: stats.orders, color: '#f59e0b' },
            { label: 'Doanh thu', value: `${stats.revenue.toLocaleString()}đ`, color: '#ef4444' }
          ].map(stat => (
            <div key={stat.label} style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <h3 style={{ fontSize: '2rem', color: stat.color }}>{stat.value}</h3>
              <p style={{ color: '#64748b' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
          {['books', 'orders'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '10px 20px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                background: activeTab === tab ? '#2563eb' : '#e2e8f0',
                color: activeTab === tab ? 'white' : '#475569',
                fontWeight: '600'
              }}
            >
              {tab === 'books' ? 'Quản lý Sách' : 'Đơn hàng'}
            </button>
          ))}
        </div>

        {activeTab === 'books' && (
          <>
            <form onSubmit={submitBook} style={{ background: 'white', padding: '30px', borderRadius: '12px', marginBottom: '30px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <h2>{editingId ? "Sửa sách" : "Thêm sách mới"}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '15px' }}>
                <input placeholder="Tên sách" value={form.title} onChange={(e) => changeField("title", e.target.value)} required />
                <input placeholder="Tác giả" value={form.author} onChange={(e) => changeField("author", e.target.value)} required />
                <input placeholder="Thể loại" value={form.category} onChange={(e) => changeField("category", e.target.value)} />
                <input placeholder="Giá" type="number" value={form.price} onChange={(e) => changeField("price", e.target.value)} required />
                <input placeholder="URL ảnh bìa" value={form.image_url} onChange={(e) => changeField("image_url", e.target.value)} style={{ gridColumn: 'span 2' }} />
              </div>
              <textarea placeholder="Mô tả" value={form.description} onChange={(e) => changeField("description", e.target.value)} style={{ width: '100%', minHeight: '80px', marginBottom: '15px' }} />
              <textarea placeholder="Đọc thử (Chương 1)" value={form.read_trial} onChange={(e) => changeField("read_trial", e.target.value)} style={{ width: '100%', minHeight: '80px', marginBottom: '15px' }} />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary">{editingId ? "Lưu thay đổi" : "Thêm sách"}</button>
                {editingId && (
                  <button type="button" className="btn btn-outline" onClick={() => { setEditingId(null); setForm({ title: "", author: "", category: "", price: "", image_url: "", description: "", read_trial: "" }); }}>
                    Hủy
                  </button>
                )}
              </div>
            </form>

            <h2>Danh sách sách ({books.length})</h2>
            <div className="table-wrap" style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Tên sách</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Tác giả</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Thể loại</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Giá</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '12px' }}>{book.title}</td>
                      <td style={{ padding: '12px' }}>{book.author}</td>
                      <td style={{ padding: '12px' }}>{book.category}</td>
                      <td style={{ padding: '12px' }}>{book.price.toLocaleString()}đ</td>
                      <td style={{ padding: '12px' }}>
                        <button className="btn btn-outline small" onClick={() => editBook(book)} style={{ marginRight: '8px' }}>Sửa</button>
                        <button className="btn btn-danger small" onClick={() => deleteBook(book.id)}>Xóa</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'orders' && (
          <>
            <h2>Danh sách đơn hàng ({orders.length})</h2>
            <div className="order-list" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {orders.map((order) => (
                <article key={order.id} style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>Đơn hàng #{order.id}</strong>
                      <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{order.customer_name} - {order.user_email}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>{order.total?.toLocaleString()}đ</p>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        background: order.status === 'pending' ? '#fef3c7' : '#d1fae5',
                        color: order.status === 'pending' ? '#92400e' : '#065f46'
                      }}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
