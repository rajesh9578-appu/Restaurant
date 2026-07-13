const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String 
  },
  price: { 
    type: Number, 
    required: true 
  },
  category: { 
    type: String, 
    enum: ['Starters', 'Main Course', 'Desserts', 'Beverages'], 
    required: true 
  },
  availability: { 
    type: Boolean, 
    default: true 
  }
});

module.exports = mongoose.model('FoodItem', foodItemSchema);