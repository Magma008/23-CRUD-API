const { Op } = require("sequelize");
const { SeatType } = require("../models");
const { validateSeatType } = require("../validation/seatTypeValidation");

exports.createSeatType = async (req, res) => {
    try {
        const { error } = validateSeatType(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const seatType = await SeatType.create(req.body);
        res.status(201).json({
            success: true,
            message: "Seat type has been created.",
            data: seatType,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This seat type already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Seat type is either incorrect or uncompleted!",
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

exports.getAllSeatTypes = async (req, res) => {
    try {
        const seatTypes = await SeatType.findAll({});
        res.status(200).json({
            success: true,
            message: "Successfully got all of the seat types!",
            data: seatTypes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getSeatTypeById = async (req, res) => {
    try {
        const seatType = await SeatType.findByPk(req.params.id, {});

        if (!seatType)
            return res.status(404).json({
                success: false,
                message: "Seat type not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the seat type!",
            data: seatType,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateSeatType = async (req, res) => {
    try {
        const seatType = await SeatType.findByPk(req.params.id);

        if (!seatType)
            return res.status(404).json({
                success: false,
                message: "Seat type not found!",
            });

        const { error } = validateSeatType(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await seatType.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the seat type!",
            data: seatType,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteSeatType = async (req, res) => {
    try {
        const seatType = await SeatType.findByPk(req.params.id);
        if (!seatType)
            return res.status(404).json({
                success: false,
                message: "Seat type not found",
            });

        await seatType.destroy();
        res.status(200).json({
            success: true,
            message: "Seat type deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchSeatTypes = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const seatTypes = await SeatType.findAll({
            where: {
                [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
            },
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: seatTypes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
