const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// 1. DATABASE CONNECTION
const MONGO_URI = "mongodb://127.0.0.1:27017/restaurantDB";
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully! ✅"))
  .catch(err => console.log("DB Connection Error ❌:", err));

// 2. SCHEMAS
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, default: 'customer' } 
});
const User = mongoose.model('User', userSchema);

const foodSchema = new mongoose.Schema({
  name: String,
  restaurant: String,
  price: Number,
  time: String,
  tag: String,
  image: String,
  createdAt: { type: Date, default: Date.now }
});
const Food = mongoose.model('fooditems', foodSchema);

// ---------------------------------------------------------
// 3. NODEMAILER SETUP 
// Inga 'ADMIN_MAIL' nu oru variable create pannittaen so neenga ellatheyum matha vendam
// ---------------------------------------------------------
const ADMIN_MAIL = '953623104082@ritrjpm.ac.in'; // <--- Inga unga mail-ah podunga
const APP_PASSWORD = 'bdvp uaiv adhg lsfa'; // <--- Inga unga 16-digit app password

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: ADMIN_MAIL, 
    pass: APP_PASSWORD 
  }
});

// 4. API ROUTES

// --- SIGNUP ROUTE ---
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newUser = new User({ name, email, password });
    await newUser.save();

    const mailOptions = {
      from: ADMIN_MAIL, // Unga mail-la irundhu pogum
      to: email,       // Signup panna user-ku pogum
      subject: 'Welcome to DelishGO! 🍕',
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #ea580c;">Hi ${name}, Welcome to the Family! 🍟</h2>
          <p>Unga account success-ah create aayiduchi. Enjoy your first meal with us.</p>
          <p>Best Regards,<br/><b>DelishGO Team</b></p>
        </div>
      `
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) console.log("Mail Error ❌:", error);
      else console.log("Welcome Mail Sent ✅ to: " + email);
    });

    res.status(201).json({ message: "Success", user: newUser });
  } catch (err) {
    res.status(400).json({ error: "Email already exists!" });
  }
});

// --- LOGIN ROUTE ---
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  if (user) {
    const offerMail = {
      from: ADMIN_MAIL,
      to: email,
      subject: 'Special Festival Offer! 🎁',
      text: `Hi ${user.name}, Special offer for you! Today get 50% OFF on all Combo Meals.`
    };

    transporter.sendMail(offerMail, (error, info) => {
      if (error) console.log("Offer Mail Error ❌");
      else console.log("Offer Mail Sent ✅ to: " + email);
    });

    res.json(user);
  } else {
    res.status(401).json({ error: "Invalid Credentials" });
  }
});

// --- FOOD ROUTES ---
app.get('/api/food', async (req, res) => {
  const foods = await Food.find().sort({ createdAt: -1 });
  res.json(foods);
});

app.post('/api/food/add', async (req, res) => {
  try {
    const newFood = new Food(req.body);
    await newFood.save();
    res.status(201).json({ message: "Food Added!", food: newFood });
  } catch (err) {
    res.status(500).json({ error: "Failed to add food" });
  }
});

app.delete('/api/food/:id', async (req, res) => {
  await Food.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// 5. SERVER START
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend Server running on port ${PORT} 🚀`));