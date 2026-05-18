const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// ─── Config (no .env needed) ───────────────────────────────
const PORT = 5000;
const MONGO_URI = 'mongodb://localhost:27017/quicknotes';
const JWT_SECRET = 'quicknotes_super_secret_2024';

// Export for use in routes
global.JWT_SECRET = JWT_SECRET;

// ─── App setup ─────────────────────────────────────────────
const app = express();
app.use(cors());
app.use(express.json());

// ─── Database ──────────────────────────────────────────────
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.log('❌ MongoDB Error:', err.message));

// ─── Routes ────────────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

// ─── Health check ──────────────────────────────────────────
app.get('/', (req, res) => res.json({ message: '✅ QuickNotes API running' }));

// ─── Error handler ─────────────────────────────────────────
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

// ─── Start ─────────────────────────────────────────────────
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

module.exports = app;
