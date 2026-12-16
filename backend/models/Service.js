const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  time: { type: String, required: true }, // Morning, Afternoon or Evening
  price: { type: Number, required: true, min: 0 },
  icon: { type: String, default: '🧼' },
  description: { type: String, default: '', maxlength: 1000 },
});

module.exports = mongoose.model('Service', serviceSchema);
