const express = require('express');
const router = express.Router();
const FoodItem = require('../models/FoodItem');

router.get('/', async (req, res) => {
    const items = await FoodItem.find();
    res.json(items);
});

module.exports = router;