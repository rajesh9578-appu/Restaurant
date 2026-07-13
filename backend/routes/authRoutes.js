const express = require('express');
const router = express.Router();

// Register Route
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        console.log("✅ Signup Request Received for:", name);
        
        // Ippo dummy response tharom, navigation work aagurathuku
        return res.status(201).json({ 
            name, 
            email, 
            token: "dummy-jwt-token" 
        });
    } catch (err) {
        return res.status(500).json({ message: "Signup failed" });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("✅ Login Request Received for:", email);
        return res.status(200).json({ 
            email, 
            token: "dummy-jwt-token" 
        });
    } catch (err) {
        return res.status(500).json({ message: "Login failed" });
    }
});

module.exports = router;