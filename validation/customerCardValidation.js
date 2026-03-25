const Joi = require("joi");

const validateCustomerCard = (customerCard) => {
    const schema = Joi.object({
        customerId: Joi.number().integer().required(),
        name: Joi.string().min(1).required(),
        phone: Joi.string().allow("", null),
        number: Joi.string().min(4).required(),
        year: Joi.string().required(),
        month: Joi.string().min(1).max(2).required(),
        isActive: Joi.boolean().optional(),
        isMain: Joi.boolean().optional(),
    });

    return schema.validate(customerCard);
};

module.exports = { validateCustomerCard };
