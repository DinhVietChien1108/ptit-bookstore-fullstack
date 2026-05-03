import React, { useState, useEffect } from 'react';
import client from '../api/client';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await client.get('/orders/my');
        setOrders(res.data);
      } catch (err) {
        console.error("Lỗi lấy đơn hàng:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="container"><h3>Đang tải đơn hàng...</h3></div>;

  return (
    <section className="container" style={{ padding: '40px 0' }}>
      <h1 style={{ marginBottom: '30px' }}>Đơn Hàng Của Tôi</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', color: '#64748b' }}>
          <p>Bạn chưa có đơn hàng nào.</p>
        </div>
      ) : (
        <div className="order-list" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {orders.map((order) => (
            <article key={order.id} style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <strong>Đơn hàng #{order.id}</strong>
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{new Date(order.created_at).toLocaleString('vi-VN')}</p>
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

              {order.items && order.items.length > 0 && (
                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '15px' }}>
                  {order.items.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#475569', marginBottom: '5px' }}>
                      <span>{item.title} x {item.quantity}</span>
                      <span>{(item.price * item.quantity).toLocaleString()}đ</span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
