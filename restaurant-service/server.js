const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const Restaurant = require('./models/Restaurant');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5002;
const MONGO_URI = process.env.MONGO_URI;

app.get('/api/restaurants', async (req, res) => {
  try {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

console.log('Connecting to Restaurant Database...');

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected successfully for Restaurant Service');

    await Restaurant.deleteMany({});
    
    // ক্যাটাগরি অনুযায়ী খাবার সাজানো
    await Restaurant.create({
      name: "Grand Global Food Court",
      cuisine: "Multi-Cuisine Hub",
      address: "Park Street, Kolkata",
      categories: [
        {
          categoryName: "🥟 Momo Counter",
          items: [
            { name: "Steamed Chicken Momo (6 pcs)", price: 130, description: "Juicy chicken-filled steamed momos with spicy dip" },
            { name: "Pan Fried Momo", price: 160, description: "Crispy pan-fried momos tossed in spicy schezwan sauce" },
            { name: "Veg Cheese Momo", price: 140, description: "Loaded with cheese and assorted veggies" },
            { name: "Darjeeling Kurkure Momo", price: 180, description: "Super crispy deep-fried momos with special crunch" }
          ]
        },
        {
          categoryName: "🍜 Chinese & Noodles",
          items: [
            { name: "Chicken Hakka Noodles", price: 220, description: "Stir-fried noodles with chicken and veggies" },
            { name: "Chilli Chicken", price: 280, description: "Juicy chicken chunks in hot garlic sauce" },
            { name: "Veg Manchurian", price: 200, description: "Fried veg balls in spicy tangy gravy" },
            { name: "Schezwan Fried Rice", price: 240, description: "Spicy wok-tossed rice with schezwan sauce" }
          ]
        },
        {
          categoryName: "🍕 Italian & Pizza",
          items: [
            { name: "Margherita Pizza", price: 350, description: "Classic cheese and fresh basil pizza" },
            { name: "White Sauce Pasta", price: 290, description: "Penne pasta in rich creamy garlic sauce" },
            { name: "Red Sauce Arrabiata Pasta", price: 270, description: "Spicy tomato-based Italian pasta" },
            { name: "Garlic Bread with Cheese", price: 160, description: "Oven-baked crusty bread loaded with cheese" }
          ]
        },
        {
          categoryName: "🥪 Sandwiches & Burgers",
          items: [
            { name: "Classic Cheeseburger", price: 210, description: "Juicy chicken patty with melted cheese and lettuce" },
            { name: "Grilled Chicken Sandwich", price: 190, description: "Loaded with grilled chicken, lettuce, and mayo" },
            { name: "Crispy Veg Burger", price: 150, description: "Crunchy potato and veg patty burger" }
          ]
        },
        {
          categoryName: "🍛 Bengali Special",
          items: [
            { name: "Basanti Pulao", price: 250, description: "Sweet flavored yellow rice" },
            { name: "Kosha Mangsho", price: 450, description: "Slow cooked spicy mutton curry" },
            { name: "Fish Orish", price: 320, description: "Traditional Bengali style Rohu fish curry" }
          ]
        },
        {
          categoryName: "🍨 Desserts & Ice Cream",
          items: [
            { name: "Chocolate Brownie with Ice Cream", price: 190, description: "Warm fudgy brownie topped with vanilla ice cream" },
            { name: "Vanilla Scoop with Hot Fudge", price: 120, description: "Classic vanilla ice cream with thick chocolate syrup" },
            { name: "Tutti Frutti Sundae", price: 160, description: "Multi-flavor ice cream loaded with fruits and nuts" }
          ]
        }
      ]
    });

    app.listen(PORT, () => {
      console.log(`Restaurant Service running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });