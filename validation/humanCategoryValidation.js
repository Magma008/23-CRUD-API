const Joi = require("joi");

const validateHumanCategory = (humanCategory) => {
    const schema = Joi.object({
        name: Joi.string().min(3).required(),
        startAge: Joi.number().integer().allow(null).optional(),
        finishAge: Joi.number().integer().allow(null).optional(),
        gender: Joi.string().allow("", null).optional(),
    });

    return schema.validate(humanCategory);
};

module.exports = { validateHumanCategory };
