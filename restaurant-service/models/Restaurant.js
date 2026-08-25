const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: { type: String, required: true },
  address: { type: String, required: true },
  categories: [
    {
      categoryName: String,
      items: [
        {
          name: String,
          price: Number,
          description: String
        }
      ]
    }
  ]
});

module.exports = mongoose.model('Restaurant', restaurantSchema);