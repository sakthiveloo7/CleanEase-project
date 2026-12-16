const router = require('express').Router();
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const requireAuth = require('../middleware/auth');

// Every route below needs a logged-in user
router.use(requireAuth);

const today = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

// GET /api/bookings  -> my bookings
router.get('/', async (req, res) => {
  res.json(await Booking.find({ user: req.userId }).sort('-createdAt'));
});

// POST /api/bookings  -> make a booking
router.post('/', async (req, res) => {
  const body = req.body || {};
  const { serviceId, date } = body;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

  // 1) check the data (never trust the browser)
  if (!mongoose.isValidObjectId(serviceId)) return res.status(400).json({ message: 'Choose a service' });
  if (name.length < 2 || name.length > 100) return res.status(400).json({ message: 'Enter a name between 2 and 100 characters', field: 'name' });
  if (!/^\d{10}$/.test(phone || '')) return res.status(400).json({ message: 'Enter a 10 digit phone number', field: 'phone' });
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ message: 'Please pick a valid date', field: 'date' });
  const parsedDate = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    return res.status(400).json({ message: 'Please pick a valid date', field: 'date' });
  }
  if (date < today()) return res.status(400).json({ message: 'Pick today or a future date', field: 'date' });
  if (notes.length > 1000) return res.status(400).json({ message: 'Notes must be 1000 characters or fewer', field: 'notes' });

  const service = await Service.findById(serviceId);
  if (!service) return res.status(404).json({ message: 'Service not found' });

  // 2) is the service free on that date?
  if (await Booking.exists({ service: service._id, date, status: 'Booked' })) {
    return res.status(409).json({ message: `${service.name} is already booked on that date`, field: 'date' });
  }

  // 3) save. The price comes from the database, not from the browser.
  try {
    const booking = await Booking.create({
      user: req.userId,
      service: service._id,
      serviceName: service.name,
      price: service.price,
      date,
      name,
      phone,
      notes,
    });
    res.status(201).json(booking);
  } catch (error) {
    if (error.code === 11000) {
      // someone else booked at the same moment
      return res.status(409).json({ message: `${service.name} is already booked on that date`, field: 'date' });
    }
    throw error;
  }
});

// PUT /api/bookings/:id/cancel  -> cancel my booking
router.put('/:id/cancel', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Booking not found' });
  // "user: req.userId" makes sure people can only change their own bookings
  const booking = await Booking.findOneAndUpdate({ _id: req.params.id, user: req.userId }, { status: 'Cancelled' }, { new: true });
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  res.json(booking);
});

// DELETE /api/bookings/:id  -> remove my booking
router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Booking not found' });
  const booking = await Booking.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  res.json({ message: 'Booking removed' });
});

module.exports = router;
