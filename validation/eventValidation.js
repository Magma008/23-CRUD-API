const Joi = require("joi");

const validateEvent = (event) => {
    const schema = Joi.object({
        name: Joi.string().min(3).required(),
        photo: Joi.string().allow("", null),
        startDate: Joi.string().required(),
        startTime: Joi.string().allow("", null),
        finishDate: Joi.string().allow("", null),
        finishTime: Joi.string().allow("", null),
        info: Joi.string().allow("", null),
        eventTypeId: Joi.number().integer().allow(null),
        humanCategoryId: Joi.number().integer().allow(null),
        venueId: Joi.number().integer().required(),
        langId: Joi.number().integer().allow(null),
        releaseDate: Joi.string().allow("", null),
    });

    return schema.validate(event);
};

module.exports = { validateEvent };
