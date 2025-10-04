const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware untuk parsing form
app.use(bodyParser.urlencoded({ extended: true }));

// Public folder
app.use(express.static(path.join(__dirname, 'public')));

// Route POST /login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === '12345') {
    // ✅ Redirect ke halaman beranda
    res.redirect('/beranda.html');
  } else {
    // ❌ Jika gagal
    res.send('<h2>Login gagal! Username atau password salah.</h2>');
  }
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
