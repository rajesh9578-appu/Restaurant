const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// --- 1. DATABASE CONNECTION ---
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/restaurantDB";

// --- 2. MODELS ---
const Food = mongoose.model('Food', new mongoose.Schema({
  name: String, price: Number, restaurant: String, image: String, time: String, tag: String, category: String 
}), 'fooditems');

const User = mongoose.model('User', new mongoose.Schema({
  name: String, email: { type: String, unique: true }, password: String, role: { type: String, default: 'customer' }
}));

const Order = mongoose.model('Order', new mongoose.Schema({
  totalAmount: Number, status: { type: String, default: 'Pending' }
}), 'orders');

// --- 3. DEFAULT ADMIN SETUP ---
const createDefaultAdmin = async () => {
  const adminEmail = "953623104082@ritrjpm.ac.in";
  const adminExists = await User.findOne({ email: adminEmail });
  if (!adminExists) {
    await new User({
      name: "Admin",
      email: adminEmail,
      password: "admin123",
      role: "admin"
    }).save();
    console.log("✅ Default admin created!");
  }
};

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully! ✅");
    createDefaultAdmin();
  })
  .catch(err => console.log("DB Error ❌:", err));

// --- 4. AUTH ROUTES ---
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (user) return res.json({ _id: user._id, name: user.name, email: user.email, role: user.role || 'customer' });
  res.status(401).json({ message: "Invalid Email or Password" });
});

app.post('/api/auth/register', async (req, res) => {
  try { await new User(req.body).save(); res.status(201).json({ message: "Registered!" }); }
  catch (err) { res.status(500).json({ message: "Register failed" }); }
});

// --- 5. FOOD & ADMIN ROUTES ---
app.get('/api/food', async (req, res) => res.json(await Food.find()));

app.post('/api/food/add', async (req, res) => {
  try { const item = await new Food(req.body).save(); res.status(201).json(item); }
  catch (err) { res.status(500).json({ message: "Add failed" }); }
});

app.delete('/api/food/:id', async (req, res) => {
  await Food.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.get('/api/admin/stats', async (req, res) => {
  const totalItems = await Food.countDocuments();
  const orders = await Order.find();
  const revenue = orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0);
  res.json({ totalItems, totalOrders: orders.length, revenue });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));