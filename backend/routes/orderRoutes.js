const express = require('express');
const router = express.Router();
const orderCtrl = require('../controllers/orderController');

router.post('/place', orderCtrl.placeOrder);
router.get('/track/:id', orderCtrl.trackOrder);
router.patch('/pay/:id', orderCtrl.processPayment);

module.exports = router;