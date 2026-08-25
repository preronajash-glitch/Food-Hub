const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const Order = require('./models/Order');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5003;
const MONGO_URI = process.env.MONGO_URI;

// নতুন অর্ডার তৈরি করার API
app.post('/api/orders', async (req, res) => {
  try {
    const { userId, restaurantId, items, totalAmount, deliveryAddress } = req.body;
    const order = new Order({
      userId,
      restaurantId,
      items,
      totalAmount,
      deliveryAddress
    });
    await order.save();
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ইউজারের সব অর্ডারের তালিকা দেখার API
app.get('/api/orders/user/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

console.log('Connecting to Order Database...');

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully for Order Service');
    app.listen(PORT, () => {
      console.log(`Order Service running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });