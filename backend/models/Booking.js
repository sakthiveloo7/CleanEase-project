const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    serviceName: { type: String, required: true, maxlength: 120 },
    price: { type: Number, required: true, min: 0 },
    date: { type: String, required: true }, // "2026-12-25"
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    phone: { type: String, required: true, match: /^\d{10}$/ },
    notes: { type: String, default: '', maxlength: 1000 },
    status: { type: String, enum: ['Booked', 'Cancelled'], default: 'Booked' },
  },
  { timestamps: true }
);

// The database itself refuses a second active booking for the same service and date
bookingSchema.index({ service: 1, date: 1 }, { unique: true, partialFilterExpression: { status: 'Booked' } });

module.exports = mongoose.model('Booking', bookingSchema);
