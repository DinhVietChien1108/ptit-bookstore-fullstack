import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();
    const count = cart.reduce((a, c) => a + c.quantity, 0);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar" style={{ background: 'white', padding: '15px 0', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 100 }}>
            <div className="container" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Link to="/" className="navbar-brand" style={{fontSize: '1.8rem', color: '#1e293b', textDecoration: 'none', fontWeight: '800'}}>
                    <span style={{color: '#2563eb'}}>PTIT</span> BOOKSTORE
                </Link>
                <div className="nav-links" style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
                    <Link to="/" style={{textDecoration: 'none', color: '#475569', fontWeight: '600'}}>Trang chủ</Link>
                    <Link to="/cart" style={{background: '#f1f5f9', padding: '10px 20px', borderRadius: '12px', position: 'relative', textDecoration: 'none', color: '#1e293b'}}>
                        🛒 Giỏ hàng
                        {count > 0 && (
                            <span style={{position: 'absolute', top: '-5px', right: '-5px', background: '#ef4444', color: 'white', borderRadius: '50%', padding: '2px 7px', fontSize: '11px'}}>
                                {count}
                            </span>
                        )}
                    </Link>
                    {user ? (
                        <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                            <span style={{fontWeight: '600', color: '#2563eb'}}>Hi, {user.name}</span>
                            {user.role === 'admin' && (
                                <Link to="/admin" style={{textDecoration: 'none', color: '#f59e0b', fontWeight: '600', fontSize: '0.9rem'}}>Admin</Link>
                            )}
                            <button onClick={handleLogout} style={{background: '#fee2e2', border: 'none', color: '#ef4444', padding: '8px 15px', borderRadius: '10px', cursor: 'pointer', fontWeight: '600'}}>Đăng xuất</button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn-pro" style={{padding: '10px 25px', textDecoration: 'none', width: 'auto', display: 'inline-block'}}>Đăng nhập</Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
