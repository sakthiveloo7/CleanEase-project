const router = require('express').Router();
const mongoose = require('mongoose');
const Service = require('../models/Service');

// GET /api/services  -> all services
router.get('/', async (req, res) => {
  res.json(await Service.find().sort('price'));
});

// GET /api/services/:id  -> one service
router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Service not found' });
  const service = await Service.findById(req.params.id);
  if (!service) return res.status(404).json({ message: 'Service not found' });
  res.json(service);
});

module.exports = router;
