const Customer = require('../models/Customer');
const bcrypt = require('bcryptjs');
const sendWelcomeEmail = require('../utils/sendEmail'); // Mail utility-ah import pannunga

// --- 1. REGISTER (Sign Up) ---
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Email already registered-ah nu check panrom
    let user = await Customer.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "Email already exists! ❌" });
    }

    // Password-ah safe-ah hash panrom
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Database-la pudhu user-ah create panrom
    user = new Customer({
      name,
      email,
      password: hashedPassword
    });

    // DB-la save panrom
    await user.save();

    // --- TRIGGER WELCOME MAIL ---
    // User-ku response anupurathukku munaadi mail logic-ah run panrom
    try {
      await sendWelcomeEmail(user.email, user.name);
      console.log(`Welcome mail triggered for: ${user.email}`);
    } catch (mailErr) {
      // Mail send aagala-na signup-ah stop panna koodathu, so just error log mattum
      console.error("User created, but welcome mail failed:", mailErr.message);
    }

    // Success response with user details
    res.status(201).json({ 
      _id: user._id, 
      name: user.name, 
      email: user.email, 
      role: user.role 
    });

  } catch (err) {
    console.error("Signup Controller Error:", err);
    res.status(500).json({ message: "Server Error during Registration" });
  }
};

// --- 2. LOGIN ---
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // User DB-la irukkarah-nu check panrom
    const user = await Customer.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found! ❌" });
    }

    // Bcrypt use panni password match aagudha-nu check panrom
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password! ❌" });
    }

    // Login success - sending user data back
    res.json({ 
      _id: user._id, 
      name: user.name, 
      email: user.email, 
      role: user.role 
    });

  } catch (err) {
    console.error("Login Controller Error:", err);
    res.status(500).json({ message: "Server Error during Login" });
  }
};