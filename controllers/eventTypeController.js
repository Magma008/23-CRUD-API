const { Op } = require("sequelize");
const { EventType } = require("../models");
const { validateEventType } = require("../validation/eventTypeValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createEventType = async (req, res) => {
    try {
        const { error } = validateEventType(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const eventType = await EventType.create(req.body);
        res.status(201).json({
            success: true,
            message: "Event type has been created.",
            data: eventType,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This event type already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Event type is either incorrect or uncompleted!",
                errors: error.errors.map((e) => e.message),
            });
        }

        if (error.name === "SequelizeForeignKeyConstraintError") {
            return res.status(400).json({
                success: false,
                message:
                    "parentEventTypeId must reference an existing event type id, or omit it / use null for a root type.",
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

exports.getAllEventTypes = async (req, res) => {
    try {
        const eventTypes = await EventType.findAll({
            ...associationIncludes.eventType,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the event types!",
            data: eventTypes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getEventTypeById = async (req, res) => {
    try {
        const eventType = await EventType.findByPk(req.params.id, {
            ...associationIncludes.eventType,
        });

        if (!eventType)
            return res.status(404).json({
                success: false,
                message: "Event type not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the event type!",
            data: eventType,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateEventType = async (req, res) => {
    try {
        const eventType = await EventType.findByPk(req.params.id);

        if (!eventType)
            return res.status(404).json({
                success: false,
                message: "Event type not found!",
            });

        const { error } = validateEventType(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await eventType.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the event type!",
            data: eventType,
        });
    } catch (error) {
        if (error.name === "SequelizeForeignKeyConstraintError") {
            return res.status(400).json({
                success: false,
                message:
                    "parentEventTypeId must reference an existing event type id, or omit it / use null for a root type.",
            });
        }
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteEventType = async (req, res) => {
    try {
        const eventType = await EventType.findByPk(req.params.id);
        if (!eventType)
            return res.status(404).json({
                success: false,
                message: "Event type not found",
            });

        await eventType.destroy();
        res.status(200).json({
            success: true,
            message: "Event type deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchEventTypes = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const eventTypes = await EventType.findAll({
            where: {
                [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
            },
            ...associationIncludes.eventType,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: eventTypes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
