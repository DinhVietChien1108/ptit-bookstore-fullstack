import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import client from '../api/client';
import { useCart } from '../context/CartContext';

export default function BookDetail() {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const { addToCart } = useCart();
    const [activeTab, setActiveTab] = useState('desc'); // Quản lý Tab: desc (Mô tả) hoặc read (Đọc thử)

    useEffect(() => {
        // Lấy dữ liệu chi tiết sách từ API Backend
        client.get(`/books/${id}`)
            .then(res => setBook(res.data))
            .catch(err => console.error("Lỗi khi tải chi tiết sách:", err));
    }, [id]);

    // Trạng thái chờ khi dữ liệu chưa về
    if (!book) return (
        <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
            <h3 className="header-title">Đang tải thông tin sách... ⏳</h3>
        </div>
    );

    return (
        <div className="container" style={{ marginTop: '50px', marginBottom: '80px' }}>
            {/* 1. Phần Breadcrumbs: Điều hướng cho người dùng */}
            <nav style={{ marginBottom: '20px' }}>
                <Link to="/" style={{ textDecoration: 'none', color: '#64748b', fontSize: '0.9rem' }}>Trang chủ</Link>
                <span style={{ margin: '0 10px', color: '#cbd5e1' }}>/</span>
                <span style={{ color: '#1e293b', fontWeight: '600' }}>{book.category || 'Sách công nghệ'}</span>
            </nav>

            {/* 2. Phần Header: Ảnh và Thông tin mua hàng */}
            <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                {/* Ảnh bìa sách với hiệu ứng đổ bóng chuyên nghiệp */}
                <div style={{ flex: '1', minWidth: '300px' }}>
                    <img 
                        src={book.imageUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600'} 
                        alt={book.title}
                        style={{
                            width: '100%', 
                            borderRadius: '24px', 
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                            objectFit: 'cover'
                        }}
                        onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=600'}
                    />
                </div>

                {/* Thông tin chi tiết bên cạnh ảnh */}
                <div style={{ flex: '1.5', minWidth: '300px' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', color: '#0f172a', lineHeight: '1.2', marginBottom: '10px' }}>
                        {book.title}
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#64748b', marginBottom: '30px' }}>
                        Tác giả: <span style={{ color: '#2563eb', fontWeight: '600' }}>{book.author}</span>
                    </p>
                    
                    <div style={{ background: '#f8fafc', padding: '30px', borderRadius: '24px', marginBottom: '40px' }}>
                        <h2 style={{ color: '#ef4444', fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>
                            {book.price?.toLocaleString()} đ
                        </h2>
                        {/* Nút thêm vào giỏ hàng sử dụng class CSS Pro */}
                        <button className="btn-pro" style={{ fontSize: '1.1rem', padding: '18px' }} onClick={() => addToCart(book)}>
                            🛒 Thêm Vào Giỏ Hàng Ngay
                        </button>
                        <p style={{ marginTop: '15px', fontSize: '0.85rem', color: '#94a3b8', textAlign: 'center' }}>
                            Miễn phí vận chuyển cho sinh viên PTIT tại nội thành Hà Nội
                        </p>
                    </div>
                </div>
            </div>

            {/* 3. Phần Tabs: Chuyển đổi giữa Mô tả và Đọc thử */}
            <div style={{ marginTop: '60px' }}>
                <div style={{ display: 'flex', borderBottom: '2px solid #f1f5f9', gap: '40px', marginBottom: '30px' }}>
                    <button 
                        onClick={() => setActiveTab('desc')}
                        style={{
                            padding: '15px 0', background: 'none', border: 'none', cursor: 'pointer',
                            fontSize: '1.1rem', fontWeight: '700', color: activeTab === 'desc' ? '#2563eb' : '#94a3b8',
                            borderBottom: activeTab === 'desc' ? '3px solid #2563eb' : 'none', marginBottom: '-2px',
                            transition: '0.3s'
                        }}>Giới thiệu sách</button>
                    <button 
                        onClick={() => setActiveTab('read')}
                        style={{
                            padding: '15px 0', background: 'none', border: 'none', cursor: 'pointer',
                            fontSize: '1.1rem', fontWeight: '700', color: activeTab === 'read' ? '#2563eb' : '#94a3b8',
                            borderBottom: activeTab === 'read' ? '3px solid #2563eb' : 'none', marginBottom: '-2px',
                            transition: '0.3s'
                        }}>Đọc thử chương 1</button>
                </div>

                {/* Nội dung hiển thị theo Tab đã chọn */}
                <div style={{ lineHeight: '1.8', color: '#475569', fontSize: '1.1rem', background: 'white', padding: '40px', borderRadius: '24px', minHeight: '200px' }}>
                    {activeTab === 'desc' ? (
                        <div>
                            <p>{book.description || "Cuốn sách này là tài liệu quan trọng giúp bạn nâng cao kỹ năng lập trình và tư duy hệ thống."}</p>
                        </div>
                    ) : (
                        <div style={{ fontStyle: 'italic', color: '#334155', borderLeft: '4px solid #2563eb', paddingLeft: '20px' }}>
                            <p>"{book.readTrial || "Đang cập nhật nội dung chương 1 cho cuốn sách này..."}"</p>
                            <p style={{ marginTop: '30px', fontWeight: '700', color: '#2563eb' }}>
                                ... Hãy sở hữu ngay bản cứng tại PTIT Bookstore để khám phá trọn bộ kiến thức!
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}