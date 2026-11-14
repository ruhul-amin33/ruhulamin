import mysql from 'mysql2/promise';

let pool;
const getPool = () => pool || (pool = mysql.createPool({ uri: process.env.MYSQL_URL, ssl: { rejectUnauthorized: true }, connectionLimit: 2 }));

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.MYSQL_URL) return res.status(503).json({ error: 'Database not configured' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const name = String(b.name || '').trim().slice(0, 100);
  const email = String(b.email || '').trim().slice(0, 150);
  const message = String(b.message || '').trim().slice(0, 3000);
  if (!name || !message) return res.status(400).json({ error: 'Name and message required' });
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' });
  try {
    await getPool().execute('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)', [name, email, message]);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Server error' });
  }
}
