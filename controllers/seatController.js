const { Op } = require("sequelize");
const { Seat } = require("../models");
const { validateSeat } = require("../validation/seatValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createSeat = async (req, res) => {
    try {
        const { error } = validateSeat(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const seat = await Seat.create(req.body);
        res.status(201).json({
            success: true,
            message: "Seat has been created.",
            data: seat,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This seat already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Seat is either incorrect or uncompleted!",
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

exports.getAllSeats = async (req, res) => {
    try {
        const seats = await Seat.findAll({
            ...associationIncludes.seat,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the seats!",
            data: seats,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getSeatById = async (req, res) => {
    try {
        const seat = await Seat.findByPk(req.params.id, {
            ...associationIncludes.seat,
        });

        if (!seat)
            return res.status(404).json({
                success: false,
                message: "Seat not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the seat!",
            data: seat,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateSeat = async (req, res) => {
    try {
        const seat = await Seat.findByPk(req.params.id);

        if (!seat)
            return res.status(404).json({
                success: false,
                message: "Seat not found!",
            });

        const { error } = validateSeat(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await seat.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the seat!",
            data: seat,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteSeat = async (req, res) => {
    try {
        const seat = await Seat.findByPk(req.params.id);
        if (!seat)
            return res.status(404).json({
                success: false,
                message: "Seat not found",
            });

        await seat.destroy();
        res.status(200).json({
            success: true,
            message: "Seat deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchSeats = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const seats = await Seat.findAll({
            where: {
                [Op.or]: [{ sector: { [Op.iLike]: `%${query}%` } }],
            },
            ...associationIncludes.seat,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: seats,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
