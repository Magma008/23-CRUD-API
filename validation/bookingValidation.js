const Joi = require("joi");

const validateBooking = (booking) => {
    const schema = Joi.object({
        cartId: Joi.number().integer().required(),
        finishedAt: Joi.string().allow("", null),
        paymentMethodId: Joi.number().integer().allow(null),
        deliveryMethodId: Joi.number().integer().allow(null),
        discountCouponId: Joi.number().integer().allow(null),
        statusId: Joi.number().integer().allow(null),
    });

    return schema.validate(booking);
};

module.exports = { validateBooking };
