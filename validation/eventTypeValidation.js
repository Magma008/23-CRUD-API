const Joi = require("joi");

const validateEventType = (eventType) => {
    const schema = Joi.object({
        name: Joi.string().min(3).required(),
        parentEventTypeId: Joi.number().integer().allow(null).optional(),
    });

    return schema.validate(eventType);
};

module.exports = { validateEventType };
