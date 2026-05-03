import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BookDetail from './pages/BookDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import ChatAI from './components/ChatAI';
import Admin from './pages/Admin';
import client from './api/client';

function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    client.get('/books')
      .then(res => setBooks(res.data))
      .catch(err => console.error("Lỗi đồng bộ dữ liệu cho AI:", err));
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book/:id" element={<BookDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
          <ChatAI books={books} />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
