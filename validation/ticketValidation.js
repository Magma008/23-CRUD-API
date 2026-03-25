const Joi = require("joi");

const validateTicket = (ticket) => {
    const schema = Joi.object({
        eventId: Joi.number().integer().required(),
        seatId: Joi.number().integer().required(),
        price: Joi.number().positive().required(),
        serviceFee: Joi.number().min(0).allow(null),
        statusId: Joi.number().integer().required(),
        ticketType: Joi.number().integer().allow(null),
    });

    return schema.validate(ticket);
};

module.exports = { validateTicket };
