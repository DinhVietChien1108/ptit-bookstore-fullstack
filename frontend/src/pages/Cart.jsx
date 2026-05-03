import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
    const { cart, removeFromCart, updateQty } = useCart();
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if (cart.length === 0) return (
        <div className="container" style={{textAlign: 'center', padding: '100px 0'}}>
            <h2 style={{fontSize: '2rem', color: '#64748b'}}>Gio hang trong rong... 🛒</h2>
            <Link to="/" className="btn-pro" style={{display: 'inline-block', width: 'auto', marginTop: '20px', textDecoration: 'none'}}>Tiep tuc mua sam</Link>
        </div>
    );

    return (
        <div className="container" style={{marginTop: '50px', marginBottom: '80px'}}>
            <h2 className="header-title" style={{textAlign: 'left', marginBottom: '40px'}}>Gio Hang Cua Ban</h2>

            <div style={{display: 'flex', gap: '30px', flexWrap: 'wrap'}}>
                <div style={{flex: '2', minWidth: '350px'}}>
                    {cart.map(item => (
                        <div key={item.id} style={{
                            display: 'flex', gap: '20px', background: 'white', padding: '20px',
                            borderRadius: '20px', marginBottom: '20px', alignItems: 'center',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                        }}>
                            <img src={item.image_url} style={{width: '90px', height: '120px', borderRadius: '12px', objectFit: 'cover'}} />
                            <div style={{flex: 1}}>
                                <h3 style={{fontSize: '1.2rem', marginBottom: '5px'}}>{item.title}</h3>
                                <p style={{color: '#64748b', fontSize: '0.9rem', marginBottom: '10px'}}>{item.author}</p>
                                <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                                    <div style={{display: 'flex', alignItems: 'center', background: '#f1f5f9', borderRadius: '8px'}}>
                                        <button onClick={() => updateQty(item.id, -1)} style={{padding: '5px 12px', border: 'none', cursor: 'pointer', background: 'none'}}>-</button>
                                        <span style={{fontWeight: 'bold', width: '30px', textAlign: 'center'}}>{item.quantity}</span>
                                        <button onClick={() => updateQty(item.id, 1)} style={{padding: '5px 12px', border: 'none', cursor: 'pointer', background: 'none'}}>+</button>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} style={{color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer', fontSize: '0.9rem'}}>Xoa</button>
                                </div>
                            </div>
                            <div style={{textAlign: 'right'}}>
                                <p style={{fontWeight: '800', color: '#1e293b', fontSize: '1.1rem'}}>{ (item.price * item.quantity).toLocaleString() } d</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{flex: '1', minWidth: '300px'}}>
                    <div style={{background: 'white', padding: '30px', borderRadius: '24px', position: 'sticky', top: '100px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}>
                        <h3 style={{marginBottom: '20px', borderBottom: '1px solid #f1f5f9', paddingBottom: '15px'}}>Tong don hang</h3>
                        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px'}}>
                            <span style={{color: '#64748b'}}>Tam tinh</span>
                            <span>{subtotal.toLocaleString()} d</span>
                        </div>
                        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px'}}>
                            <span style={{color: '#64748b'}}>Phi van chuyen</span>
                            <span style={{color: '#10b981'}}>Mien phi</span>
                        </div>
                        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '20px', paddingTop: '20px', borderTop: '2px dashed #f1f5f9'}}>
                            <span style={{fontWeight: '700', fontSize: '1.2rem'}}>Tong cong</span>
                            <span style={{fontWeight: '800', fontSize: '1.4rem', color: '#2563eb'}}>{subtotal.toLocaleString()} d</span>
                        </div>
                        <Link to="/cart/checkout" className="btn-pro" style={{marginTop: '30px', padding: '16px', textDecoration: 'none', display: 'block', textAlign: 'center'}}>TIEN HANH THANH TOAN</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
