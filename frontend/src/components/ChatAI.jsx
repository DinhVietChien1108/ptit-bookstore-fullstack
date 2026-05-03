import React, { useState, useRef, useEffect } from 'react';
import client from '../api/client';

export default function ChatAI({ books }) {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([{ role: 'bot', text: 'Chao ban! Minh la thu thu ao PTIT. Ban can tim sach gi?' }]);
    const [loading, setLoading] = useState(false);
    const chatEndRef = useRef(null);

    useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;
        const userMsg = { role: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const res = await client.post('/chat', { message: input, bookList: books });
            setMessages(prev => [...prev, { role: 'bot', text: res.data.reply }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'bot', text: 'He thong AI dang ban ti, ban doi chut nhe!' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 1000 }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '60px', height: '60px', borderRadius: '50%', background: '#2563eb',
                    border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer',
                    boxShadow: '0 10px 25px rgba(37, 99, 235, 0.4)', transition: '0.3s'
                }}>
                {isOpen ? '✕' : '💬'}
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute', bottom: '80px', right: '0', width: '350px',
                    background: 'white', borderRadius: '24px', overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column',
                    border: '1px solid #e2e8f0'
                }}>
                    <div style={{ background: '#2563eb', color: 'white', padding: '20px', fontWeight: 'bold' }}>
                        Tro ly Thu Vien PTIT 🤖
                    </div>

                    <div style={{ height: '350px', overflowY: 'auto', padding: '20px', background: '#f8fafc' }}>
                        {messages.map((m, i) => (
                            <div key={i} style={{
                                textAlign: m.role === 'user' ? 'right' : 'left',
                                marginBottom: '15px'
                            }}>
                                <div style={{
                                    display: 'inline-block', padding: '12px 16px', borderRadius: '15px',
                                    background: m.role === 'user' ? '#2563eb' : 'white',
                                    color: m.role === 'user' ? 'white' : '#1e293b',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)', maxWidth: '80%',
                                    fontSize: '0.9rem', lineHeight: '1.4'
                                }}>
                                    {m.text}
                                </div>
                            </div>
                        ))}
                        {loading && <p style={{ fontSize: '12px', color: '#94a3b8' }}>AI dang suy nghi...</p>}
                        <div ref={chatEndRef} />
                    </div>

                    <div style={{ padding: '15px', display: 'flex', gap: '10px', borderTop: '1px solid #f1f5f9' }}>
                        <input
                            type="text" value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ban muon tim sach gi?"
                            style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none' }}
                        />
                        <button onClick={handleSend} style={{ background: '#2563eb', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '10px', cursor: 'pointer' }}>Gui</button>
                    </div>
                </div>
            )}
        </div>
    );
}
