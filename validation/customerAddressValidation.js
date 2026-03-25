const Joi = require("joi");

const validateCustomerAddress = (customerAddress) => {
    const schema = Joi.object({
        customerId: Joi.number().integer().required(),
        name: Joi.string().min(1).required(),
        regionId: Joi.number().integer().allow(null),
        districtId: Joi.number().integer().allow(null),
        street: Joi.string().allow("", null),
        house: Joi.string().allow("", null),
        flat: Joi.number().integer().allow(null),
        location: Joi.string().allow("", null),
        postIndex: Joi.string().allow("", null),
        info: Joi.string().allow("", null),
    });

    return schema.validate(customerAddress);
};

module.exports = { validateCustomerAddress };
