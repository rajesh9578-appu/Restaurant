const Order = require('../models/Order');

/**
 * 1. STRATEGY PATTERN - Pricing Logic
 * Unga document-la sonna maari different pricing strategies inga handle aagum.
 */
const applyPricingStrategy = (amount, strategyType) => {
    switch (strategyType) {
        case 'FESTIVAL':
            return amount * 0.90; // 10% Discount
        case 'MEMBER':
            return amount * 0.85; // 15% Discount
        case 'NORMAL':
        default:
            return amount;
    }
};

/**
 * 2. OBSERVER PATTERN - Notifications
 * Order status maarum pothu kitchen and customer-ku notify panna indha function use aagum.
 */
const notifyObservers = (orderId, status) => {
    console.log(`[OBSERVER] Notification Sent: Order ${orderId} is now ${status}`);
    // Real-time project-na inga Socket.io or Email logic varum
};

// --- CONTROLLER FUNCTIONS ---

// A. PLACE ORDER (Feature 365)
exports.placeOrder = async (req, res) => {
    try {
        const { customerName, items, totalAmount, discountType } = req.body;

        // Apply Strategy Pattern for final price
        const finalPrice = applyPricingStrategy(totalAmount, discountType || 'NORMAL');

        const newOrder = new Order({
            customerName,
            items,
            totalAmount: finalPrice,
            status: 'Placed',
            paymentStatus: 'Pending'
        });

        const savedOrder = await newOrder.save();
        notifyObservers(savedOrder._id, 'Placed');

        res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            order: savedOrder
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// B. UPDATE STATUS (Step-by-Step Enum Logic)
exports.updateStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });

        // Step-by-step logic (Enum Sequence)
        const statusSequence = {
            'Placed': 'Preparing',
            'Preparing': 'Ready',
            'Ready': 'Delivered'
        };

        const currentStatus = order.status;
        const nextAllowedStatus = statusSequence[currentStatus];
        const requestedStatus = req.body.status;

        // Validation: Sequence thappa irundha error kudukkum
        if (requestedStatus !== nextAllowedStatus && currentStatus !== 'Delivered') {
            return res.status(400).json({
                message: `Invalid Status Update! From ${currentStatus}, you can only move to ${nextAllowedStatus}`
            });
        }

        order.status = requestedStatus;
        await order.save();
        
        notifyObservers(order._id, requestedStatus); // Observer notification

        res.json({ message: `Status updated to ${requestedStatus}`, order });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// C. PROCESS PAYMENT (ADAPTER PATTERN Simulation)
exports.processPayment = async (req, res) => {
    try {
        const { paymentMethod } = req.body; // e.g., 'UPI', 'CARD'
        
        // Adapter logic: Standardizing external payment response
        console.log(`[ADAPTER] Converting ${paymentMethod} interface to System Format...`);
        
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id, 
            { paymentStatus: 'Paid' }, 
            { new: true }
        );

        res.json({
            success: true,
            message: "Payment Processed via Adapter Pattern",
            order: updatedOrder
        });
    } catch (err) {
        res.status(500).json({ error: "Payment failed" });
    }
};

// D. TRACK ORDER (Feature 4.1)
exports.trackOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};