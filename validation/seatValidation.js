const Joi = require("joi");

const validateSeat = (seat) => {
    const schema = Joi.object({
        sector: Joi.string().min(1).required(),
        rowNumber: Joi.number().integer().required(),
        number: Joi.number().integer().required(),
        venueId: Joi.number().integer().required(),
        seatTypeId: Joi.number().integer().allow(null),
        locationInSchema: Joi.string().allow("", null),
    });

    return schema.validate(seat);
};

module.exports = { validateSeat };
