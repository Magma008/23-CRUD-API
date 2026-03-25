const { Op, Sequelize } = require("sequelize");
const { Ticket } = require("../models");
const { validateTicket } = require("../validation/ticketValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createTicket = async (req, res) => {
    try {
        const { error } = validateTicket(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const ticket = await Ticket.create(req.body);
        res.status(201).json({
            success: true,
            message: "Ticket has been created.",
            data: ticket,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This ticket already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Ticket is either incorrect or uncompleted!",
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

exports.getAllTickets = async (req, res) => {
    try {
        const tickets = await Ticket.findAll({
            ...associationIncludes.ticket,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the tickets!",
            data: tickets,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getTicketById = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id, {
            ...associationIncludes.ticket,
        });

        if (!ticket)
            return res.status(404).json({
                success: false,
                message: "Ticket not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the ticket!",
            data: ticket,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);

        if (!ticket)
            return res.status(404).json({
                success: false,
                message: "Ticket not found!",
            });

        const { error } = validateTicket(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await ticket.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the ticket!",
            data: ticket,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket)
            return res.status(404).json({
                success: false,
                message: "Ticket not found",
            });

        await ticket.destroy();
        res.status(200).json({
            success: true,
            message: "Ticket deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchTickets = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const tickets = await Ticket.findAll({
            where: Sequelize.where(
                Sequelize.cast(Sequelize.col("Ticket.id"), "TEXT"),
                { [Op.iLike]: `%${query}%` },
            ),
            ...associationIncludes.ticket,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: tickets,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
