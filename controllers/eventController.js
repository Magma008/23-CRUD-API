const { Op } = require("sequelize");
const { Event } = require("../models");
const { validateEvent } = require("../validation/eventValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createEvent = async (req, res) => {
    try {
        const { error } = validateEvent(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const event = await Event.create(req.body);
        res.status(201).json({
            success: true,
            message: "Event has been created.",
            data: event,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This event already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Event is either incorrect or uncompleted!",
                errors: error.errors.map((e) => e.message),
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.findAll({
            ...associationIncludes.event,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the events!",
            data: events,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id, {
            ...associationIncludes.event,
        });

        if (!event)
            return res.status(404).json({
                success: false,
                message: "Event not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the event!",
            data: event,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);

        if (!event)
            return res.status(404).json({
                success: false,
                message: "Event not found!",
            });

        const { error } = validateEvent(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await event.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the event!",
            data: event,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event)
            return res.status(404).json({
                success: false,
                message: "Event not found",
            });

        await event.destroy();
        res.status(200).json({
            success: true,
            message: "Event deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchEvents = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const events = await Event.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { info: { [Op.iLike]: `%${query}%` } },
                ],
            },
            ...associationIncludes.event,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: events,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
