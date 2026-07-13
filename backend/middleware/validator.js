const Joi = require('joi');

const validateOrder = (req, res, next) => {
    const schema = Joi.object({
        customerName: Joi.string().min(3).required(),
        items: Joi.array().items(
            Joi.object({
                foodName: Joi.string().required(),
                quantity: Joi.number().integer().min(1).required(), // Min 1 item irukanum
                price: Joi.number().min(0).required()
            })
        ).min(1).required(),
        totalAmount: Joi.number().required(),
        discountType: Joi.string().valid('NORMAL', 'FESTIVAL', 'MEMBER')
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    next();
};

module.exports = { validateOrder };