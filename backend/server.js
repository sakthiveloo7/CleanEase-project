require('dotenv').config();
const dns = require('dns');
require('express-async-errors');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Service = require('./models/Service');

for (const name of ['MONGODB_URI', 'JWT_SECRET']) {
  if (!process.env[name]) {
    console.error(`${name} is missing. Add it to your .env file.`);
    process.exit(1);
  }
}

const dnsServers = (process.env.MONGODB_DNS_SERVERS || '').split(',').map((server) => server.trim()).filter(Boolean);
if (dnsServers.length) dns.setServers(dnsServers);

const app = express();

// CORS: only our React site may call this API
const allowed = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((s) => s.trim().replace(/\/$/, ''));
app.use(cors({ origin: (origin, cb) => (!origin || allowed.includes(origin) ? cb(null, true) : cb(new Error('Not allowed by CORS'))) }));
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'CleanEase API is running' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));

// One place for all errors
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err.code === 11000) return res.status(409).json({ message: 'This record already exists' });
  if (err.message === 'Not allowed by CORS') return res.status(403).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

// First start: add sample services if the database has none
const SAMPLE = [
  { name: 'Home Cleaning', time: 'Morning', price: 1499, icon: '🏠', description: 'Regular cleaning for rooms, kitchen and bathrooms.' },
  { name: 'Deep Cleaning', time: 'Afternoon', price: 2999, icon: '✨', description: 'A slow, thorough clean for a home that needs a fresh start.' },
  { name: 'Kitchen Cleaning', time: 'Morning', price: 999, icon: '🍳', description: 'Counters, sink, stove and cabinets cleaned properly.' },
  { name: 'Window Cleaning', time: 'Afternoon', price: 799, icon: '🪟', description: 'Clear glass and clean frames, inside and outside.' },
  { name: 'Office Cleaning', time: 'Evening', price: 3499, icon: '🏢', description: 'Desks, floors and shared spaces ready for work.' },
  { name: 'Move-in Cleaning', time: 'Morning', price: 3999, icon: '📦', description: 'Make a new home fresh before you move in.' },
];

const port = process.env.PORT || 3002;
mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB connected');
    if ((await Service.countDocuments()) === 0) {
      await Service.insertMany(SAMPLE);
      console.log('Sample services added');
    }
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  });
