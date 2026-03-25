const Joi = require("joi");

const validateCustomer = (customer) => {
    const schema = Joi.object({
        firstName: Joi.string().min(1).required(),
        lastName: Joi.string().min(1).required(),
        phone: Joi.string().allow("", null),
        hashedPassword: Joi.string().min(3).required(),
        email: Joi.string().email().required(),
        birthDate: Joi.string().allow("", null),
        gender: Joi.number().integer().allow(null),
        langId: Joi.number().integer().allow(null),
        hashedRefreshToken: Joi.string().allow("", null),
    });

    return schema.validate(customer);
};

module.exports = { validateCustomer };
