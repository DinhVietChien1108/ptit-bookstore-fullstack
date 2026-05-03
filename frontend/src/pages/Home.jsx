import React, { useState, useEffect } from 'react';
import client from '../api/client';
import BookCard from '../components/BookCard';

export default function Home() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Tất cả');

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await client.get('/books');
                setBooks(response.data);
            } catch (err) {
                console.error("Lỗi lấy dữ liệu:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBooks();
    }, []);

    const categories = ['Tất cả', ...new Set(books.map(b => b.category))];

    const filteredBooks = books.filter(book => {
        const matchSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
        const matchCategory = selectedCategory === 'Tất cả' || book.category === selectedCategory;
        return matchSearch && matchCategory;
    });

    if (loading) return <div className="container"><h3>Đang tải kho sách khổng lồ... 🚀</h3></div>;

    return (
        <div>
            <div style={{
                background: 'linear-gradient(135deg, #1e293b 0%, #3b82f6 100%)',
                color: 'white',
                padding: '80px 0',
                textAlign: 'center',
                marginBottom: '40px'
            }}>
                <div className="container">
                    <h1 style={{fontSize: '3rem', fontWeight: '800', marginBottom: '20px'}}>Săn Sách Hay - Luyện Trình Giỏi</h1>
                    <p style={{fontSize: '1.2rem', opacity: 0.9, marginBottom: '30px'}}>Hàng ngàn đầu sách lập trình và kỹ năng dành riêng cho sinh viên PTIT.</p>
                    <input
                        type="text"
                        placeholder="🔍 Nhập tên sách bạn đang tìm kiếm..."
                        style={{
                            width: '100%',
                            maxWidth: '600px',
                            padding: '18px 25px',
                            borderRadius: '50px',
                            border: 'none',
                            fontSize: '1.1rem',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
                        }}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="container">
                <div style={{display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap', justifyContent: 'center'}}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            style={{
                                padding: '10px 22px',
                                borderRadius: '30px',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: '600',
                                transition: '0.3s',
                                background: selectedCategory === cat ? '#2563eb' : '#e2e8f0',
                                color: selectedCategory === cat ? 'white' : '#475569'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <h2 className="header-title" style={{textAlign: 'left', marginBottom: '30px'}}>Dành cho bạn</h2>
                <div className="book-grid">
                    {filteredBooks.length > 0 ? (
                        filteredBooks.map(book => <BookCard key={book.id} book={book} />)
                    ) : (
                        <div style={{textAlign: 'center', width: '100%', padding: '50px'}}>
                            <p style={{fontSize: '1.2rem', color: '#64748b'}}>Không tìm thấy cuốn sách nào phù hợp. Thử từ khóa khác nhé!</p>
                        </div>
                    )}
                </div>
            </div>

            <footer style={{marginTop: '100px', padding: '40px 0', borderTop: '1px solid #e2e8f0', textAlign: 'center', color: '#94a3b8'}}>
                <p>© 2026 PTIT Bookstore Project. Design by Chiến.</p>
            </footer>
        </div>
    );
}
