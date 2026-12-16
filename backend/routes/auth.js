const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const emailOk = (e) => /^\S+@\S+\.\S+$/.test(e || '');

// Sends back the token and the safe user details (never the password)
function sendLogin(res, user, status = 200) {
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.status(status).json({ token, name: user.name, email: user.email });
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const body = req.body || {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (name.length < 2 || name.length > 100 || !emailOk(email) || email.length > 254 || password.length < 6 || password.length > 128) {
    return res.status(400).json({ message: 'Enter your name, a valid email and a password with 6 or more characters' });
  }

  const hashed = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ name, email, password: hashed });
    sendLogin(res, user, 201);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'This email is already registered' });
    throw error;
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const body = req.body || {};
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const user = await User.findOne({ email });
  const password = typeof body.password === 'string' ? body.password : '';
  const match = user && (await bcrypt.compare(password, user.password));
  if (!match) return res.status(400).json({ message: 'Wrong email or password' });
  sendLogin(res, user);
});

module.exports = router;
