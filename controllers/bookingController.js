const { Op, Sequelize } = require("sequelize");
const { Booking } = require("../models");
const { validateBooking } = require("../validation/bookingValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createBooking = async (req, res) => {
    try {
        const { error } = validateBooking(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const booking = await Booking.create(req.body);
        res.status(201).json({
            success: true,
            message: "Booking has been created.",
            data: booking,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === " ") {
            return res.status(400).json({
                success: false,
                message: "This booking already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Booking is either incorrect or uncompleted!",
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

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.findAll({
            ...associationIncludes.booking,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the bookings!",
            data: bookings,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id, {
            ...associationIncludes.booking,
        });

        if (!booking)
            return res.status(404).json({
                success: false,
                message: "Booking not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the booking!",
            data: booking,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);

        if (!booking)
            return res.status(404).json({
                success: false,
                message: "Booking not found!",
            });

        const { error } = validateBooking(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await booking.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the booking!",
            data: booking,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking)
            return res.status(404).json({
                success: false,
                message: "Booking not found",
            });

        await booking.destroy();
        res.status(200).json({
            success: true,
            message: "Booking deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchBookings = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const bookings = await Booking.findAll({
            where: Sequelize.where(
                Sequelize.cast(Sequelize.col("Booking.id"), "TEXT"),
                { [Op.iLike]: `%${query}%` },
            ),
            ...associationIncludes.booking,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: bookings,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
