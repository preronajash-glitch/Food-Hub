const mongoose = require('mongoose');

const trackingSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  driverName: { type: String, default: 'Rahim' },
  driverPhone: { type: String, default: '+91 9876543210' },
  status: { 
    type: String, 
    enum: ['Order Received', 'Preparing', 'Out for Delivery', 'Delivered'], 
    default: 'Order Received' 
  },
  currentLocation: {
    lat: { type: Number, default: 23.2425 },
    lng: { type: Number, default: 87.8647 }
  }
}, { timestamps: true });

module.exports = mongoose.model('Tracking', trackingSchema);