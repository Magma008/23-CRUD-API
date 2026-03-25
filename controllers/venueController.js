const { Op } = require("sequelize");
const { Venue } = require("../models");
const { validateVenue } = require("../validation/venueValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createVenue = async (req, res) => {
    try {
        const { error } = validateVenue(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const venue = await Venue.create(req.body);
        res.status(201).json({
            success: true,
            message: "Venue has been created.",
            data: venue,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This venue already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Venue is either incorrect or uncompleted!",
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

exports.getAllVenues = async (req, res) => {
    try {
        const venues = await Venue.findAll({
            ...associationIncludes.venue,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the venues!",
            data: venues,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getVenueById = async (req, res) => {
    try {
        const venue = await Venue.findByPk(req.params.id, {
            ...associationIncludes.venue,
        });

        if (!venue)
            return res.status(404).json({
                success: false,
                message: "Venue not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the venue!",
            data: venue,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateVenue = async (req, res) => {
    try {
        const venue = await Venue.findByPk(req.params.id);

        if (!venue)
            return res.status(404).json({
                success: false,
                message: "Venue not found!",
            });

        const { error } = validateVenue(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await venue.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the venue!",
            data: venue,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteVenue = async (req, res) => {
    try {
        const venue = await Venue.findByPk(req.params.id);
        if (!venue)
            return res.status(404).json({
                success: false,
                message: "Venue not found",
            });

        await venue.destroy();
        res.status(200).json({
            success: true,
            message: "Venue deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchVenues = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const venues = await Venue.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { address: { [Op.iLike]: `%${query}%` } },
                ],
            },
            ...associationIncludes.venue,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: venues,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
