const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const Tracking = require('./models/Tracking');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5004;
const MONGO_URI = process.env.MONGO_URI;

// ট্র্যাকিং শুরু করার API
app.post('/api/tracking', async (req, res) => {
  try {
    const { orderId, driverName, driverPhone } = req.body;
    const tracking = new Tracking({ orderId, driverName, driverPhone });
    await tracking.save();
    res.status(201).json({ message: 'Tracking initialized', tracking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// কোনো অর্ডারের লাইভ ট্র্যাকিং দেখার API
app.get('/api/tracking/:orderId', async (req, res) => {
  try {
    const tracking = await Tracking.findOne({ orderId: req.params.orderId });
    if (!tracking) return res.status(404).json({ message: 'Tracking details not found' });
    res.json(tracking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

console.log('Connecting to Tracking Database...');

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully for Tracking Service');
    app.listen(PORT, () => {
      console.log(`Tracking Service running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });