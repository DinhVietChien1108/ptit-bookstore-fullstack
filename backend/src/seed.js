const pool = require('./db');
console.log("pool.query =", typeof pool.query);
console.log("pool.end =", typeof pool.end);
const bcrypt = require('bcryptjs');

async function seedDB() {
  try {
    console.log("Starting seed...");
    await pool.query('DELETE FROM books');
    await pool.query('ALTER SEQUENCE books_id_seq RESTART WITH 1');
    
    const books = [
      {title: 'Clean Code', author: 'Robert Martin', price: 320000, category: 'Lap trinh', image_url: 'https://covers.openlibrary.org/b/id/8233373-L.jpg'},
      {title: 'Pragmatic Programmer', author: 'Andrew Hunt', price: 450000, category: 'Lap trinh', image_url: 'https://covers.openlibrary.org/b/id/10411105-L.jpg'},
      {title: 'Design Patterns', author: 'Gang of Four', price: 580000, category: 'Kien truc', image_url: 'https://covers.openlibrary.org/b/id/12836257-L.jpg'},
      {title: 'Grokking Algorithms', author: 'Aditya Bhargava', price: 280000, category: 'Thuat toan', image_url: 'https://covers.openlibrary.org/b/id/10534289-L.jpg'},
      {title: 'Refactoring', author: 'Martin Fowler', price: 410000, category: 'Lap trinh', image_url: 'https://covers.openlibrary.org/b/id/10488661-L.jpg'},
      {title: 'Code Complete 2', author: 'Steve McConnell', price: 650000, category: 'Ky thuat', image_url: 'https://covers.openlibrary.org/b/id/8314112-L.jpg'},
      {title: 'The Mythical Man-Month', author: 'Frederick Brooks', price: 330000, category: 'Quan ly', image_url: 'https://covers.openlibrary.org/b/id/10237722-L.jpg'},
      {title: 'Head First Design Patterns', author: 'Eric Freeman', price: 520000, category: 'Kien truc', image_url: 'https://covers.openlibrary.org/b/id/8282367-L.jpg'},
      {title: 'You Dont Know JS', author: 'Kyle Simpson', price: 250000, category: 'Frontend', image_url: 'https://covers.openlibrary.org/b/id/12836270-L.jpg'},
      {title: 'Deep Work', author: 'Cal Newport', price: 190000, category: 'Ky nang', image_url: 'https://covers.openlibrary.org/b/id/12836280-L.jpg'}
    ];
    
    for (const b of books) {
      await pool.query('INSERT INTO books (title, author, price, category, image_url) VALUES ($1,$2,$3,$4,$5)', [b.title, b.author, b.price, b.category, b.image_url]);
    }
    console.log("Books seeded!");
    
    const hash1 = bcrypt.hashSync('123456', 10);
    await pool.query('INSERT INTO users (name, email, password) VALUES ($1,$2,$3) ON CONFLICT (email) DO NOTHING', ['Nguyen Van Chien', 'chien.dv@student.ptit.edu.vn', hash1]);
    
    const hash2 = bcrypt.hashSync('admin123', 10);
    await pool.query('INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4) ON CONFLICT (email) DO NOTHING', ['Admin', 'admin@ptit.edu.vn', hash2, 'admin']);
    console.log("Users seeded!");
    
  } catch(err) {
    console.error("Error:", err.message);
  } finally {
    pool.end();
  }
}
seedDB();
