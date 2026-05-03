import React from 'react';
import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
    return (
        <div className="book-card">
            <img
                src={book.image_url || `https://covers.openlibrary.org/b/id/12547191-L.jpg`}
                alt={book.title}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/200x300?text=No+Cover'; }}
            />
            <div className="book-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">Tác giả: {book.author}</p>
                <p className="book-price">{book.price?.toLocaleString('vi-VN')} đ</p>
                <Link to={`/book/${book.id}`} className="btn-buy" style={{textDecoration: 'none'}}>
                    Xem chi tiết
                </Link>
            </div>
        </div>
    );
}
