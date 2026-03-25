const { Op } = require("sequelize");
const { TicketStatus } = require("../models");
const { validateTicketStatus } = require("../validation/ticketStatusValidation");

exports.createTicketStatus = async (req, res) => {
    try {
        const { error } = validateTicketStatus(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const ticketStatus = await TicketStatus.create(req.body);
        res.status(201).json({
            success: true,
            message: "Ticket status has been created.",
            data: ticketStatus,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This ticket status already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Ticket status is either incorrect or uncompleted!",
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

exports.getAllTicketStatuses = async (req, res) => {
    try {
        const ticketStatuses = await TicketStatus.findAll({});
        res.status(200).json({
            success: true,
            message: "Successfully got all of the ticket statuses!",
            data: ticketStatuses,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getTicketStatusById = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id, {});

        if (!ticketStatus)
            return res.status(404).json({
                success: false,
                message: "Ticket status not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the ticket status!",
            data: ticketStatus,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateTicketStatus = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id);

        if (!ticketStatus)
            return res.status(404).json({
                success: false,
                message: "Ticket status not found!",
            });

        const { error } = validateTicketStatus(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await ticketStatus.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the ticket status!",
            data: ticketStatus,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteTicketStatus = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id);
        if (!ticketStatus)
            return res.status(404).json({
                success: false,
                message: "Ticket status not found",
            });

        await ticketStatus.destroy();
        res.status(200).json({
            success: true,
            message: "Ticket status deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchTicketStatuses = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const ticketStatuses = await TicketStatus.findAll({
            where: {
                [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
            },
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: ticketStatuses,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
