const Joi = require("joi");

const validateVenue = (venue) => {
    const schema = Joi.object({
        name: Joi.string().min(3).required(),
        address: Joi.string().allow("", null).optional(),
        location: Joi.string().allow("", null).optional(),
        site: Joi.string().allow("", null).optional(),
        phone: Joi.string().allow("", null).optional(),
        venueSchema: Joi.string().allow("", null).optional(),
        regionId: Joi.number().integer().allow(null).optional(),
        districtId: Joi.number().integer().allow(null).optional(),
    });

    return schema.validate(venue);
};

module.exports = { validateVenue };
