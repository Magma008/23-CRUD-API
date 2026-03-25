const Joi = require("joi");

const validateCart = (cart) => {
    const schema = Joi.object({
        customerId: Joi.number().integer().required(),
        finishedAt: Joi.string().allow("", null),
        statusId: Joi.number().integer().allow(null),
    });

    return schema.validate(cart);
};

module.exports = { validateCart };
