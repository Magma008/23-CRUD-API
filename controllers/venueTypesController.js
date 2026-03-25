const { Op, Sequelize } = require("sequelize");
const { VenueTypes } = require("../models");
const { validateVenueTypes } = require("../validation/venueTypesValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createVenueTypes = async (req, res) => {
    try {
        const { error } = validateVenueTypes(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const venueTypes = await VenueTypes.create(req.body);
        res.status(201).json({
            success: true,
            message: "Venue type link has been created.",
            data: venueTypes,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This venue type link already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Venue type link is either incorrect or uncompleted!",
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

exports.getAllVenueTypes = async (req, res) => {
    try {
        const rows = await VenueTypes.findAll({
            ...associationIncludes.venueTypes,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the venue types!",
            data: rows,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getVenueTypesById = async (req, res) => {
    try {
        const row = await VenueTypes.findByPk(req.params.id, {
            ...associationIncludes.venueTypes,
        });

        if (!row)
            return res.status(404).json({
                success: false,
                message: "Venue type link not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the venue type link!",
            data: row,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateVenueTypes = async (req, res) => {
    try {
        const row = await VenueTypes.findByPk(req.params.id);

        if (!row)
            return res.status(404).json({
                success: false,
                message: "Venue type link not found!",
            });

        const { error } = validateVenueTypes(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await row.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the venue type link!",
            data: row,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteVenueTypes = async (req, res) => {
    try {
        const row = await VenueTypes.findByPk(req.params.id);
        if (!row)
            return res.status(404).json({
                success: false,
                message: "Venue type link not found",
            });

        await row.destroy();
        res.status(200).json({
            success: true,
            message: "Venue type link deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchVenueTypes = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const rows = await VenueTypes.findAll({
            where: Sequelize.where(
                Sequelize.cast(Sequelize.col("VenueTypes.id"), "TEXT"),
                { [Op.iLike]: `%${query}%` },
            ),
            ...associationIncludes.venueTypes,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: rows,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
