const Joi = require("joi");

const validateAdmin = (admin) => {
    const schema = Joi.object({
        name: Joi.string().min(3).required(),
        login: Joi.string().min(3).required(),
        hashedPassword: Joi.string().min(3).required(),
        isActive: Joi.boolean().optional(),
        isCreator: Joi.boolean().optional(),
        hashedRefreshToken: Joi.string().allow("", null).optional(),
    });

    return schema.validate(admin);
};

module.exports = { validateAdmin };
