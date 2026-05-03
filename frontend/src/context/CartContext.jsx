import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (book) => {
        setCart(prev => {
            const exist = prev.find(x => x.id === book.id);
            if (exist) return prev.map(x => x.id === book.id ? {...x, quantity: x.quantity + 1} : x);
            return [...prev, {...book, quantity: 1}];
        });
    };

    const updateQty = (id, amount) => {
        setCart(prev => prev.map(item =>
            item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
        ));
    };

    const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

    const clearCart = () => setCart([]);

    const getTotal = () => {
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, getTotal }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
