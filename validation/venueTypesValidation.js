const Joi = require("joi");

const validateVenueTypes = (venueTypes) => {
    const schema = Joi.object({
        venueId: Joi.number().required(),
        typeId: Joi.number().required(),
    });

    return schema.validate(venueTypes);
}

module.exports = { validateVenueTypes }