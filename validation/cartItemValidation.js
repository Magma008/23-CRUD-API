const Joi = require("joi");

const validateCartItem = (cartItem) => {
    const schema = Joi.object({
        ticketId: Joi.number().integer().required(),
        cartId: Joi.number().integer().required(),
    });

    return schema.validate(cartItem);
};

module.exports = { validateCartItem };
