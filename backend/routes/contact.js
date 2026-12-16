const router = require('express').Router();
const ContactMessage = require('../models/ContactMessage');

const emailOk = (email) => /^\S+@\S+\.\S+$/.test(email);

router.post('/', async (req, res) => {
  const body = req.body || {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ message: 'Enter a name between 2 and 100 characters', field: 'name' });
  }
  if (email.length > 254 || !emailOk(email)) {
    return res.status(400).json({ message: 'Enter a valid email address', field: 'email' });
  }
  if (message.length < 10 || message.length > 2000) {
    return res.status(400).json({ message: 'Message must be between 10 and 2000 characters', field: 'message' });
  }

  await ContactMessage.create({ name, email, message });
  res.status(201).json({ message: 'Thank you. Your message has been received.' });
});

module.exports = router;
