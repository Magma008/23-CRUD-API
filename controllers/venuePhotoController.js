const { Op } = require("sequelize");
const { VenuePhoto } = require("../models");
const { validateVenuePhoto } = require("../validation/venuePhotoValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createVenuePhoto = async (req, res) => {
    try {
        const { error } = validateVenuePhoto(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const venuePhoto = await VenuePhoto.create(req.body);
        res.status(201).json({
            success: true,
            message: "Venue photo has been created.",
            data: venuePhoto,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This venue photo already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Venue photo is either incorrect or uncompleted!",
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

exports.getAllVenuePhotos = async (req, res) => {
    try {
        const venuePhotos = await VenuePhoto.findAll({
            ...associationIncludes.venuePhoto,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the venue photos!",
            data: venuePhotos,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getVenuePhotoById = async (req, res) => {
    try {
        const venuePhoto = await VenuePhoto.findByPk(req.params.id, {
            ...associationIncludes.venuePhoto,
        });

        if (!venuePhoto)
            return res.status(404).json({
                success: false,
                message: "Venue photo not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the venue photo!",
            data: venuePhoto,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateVenuePhoto = async (req, res) => {
    try {
        const venuePhoto = await VenuePhoto.findByPk(req.params.id);

        if (!venuePhoto)
            return res.status(404).json({
                success: false,
                message: "Venue photo not found!",
            });

        const { error } = validateVenuePhoto(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await venuePhoto.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the venue photo!",
            data: venuePhoto,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteVenuePhoto = async (req, res) => {
    try {
        const venuePhoto = await VenuePhoto.findByPk(req.params.id);
        if (!venuePhoto)
            return res.status(404).json({
                success: false,
                message: "Venue photo not found",
            });

        await venuePhoto.destroy();
        res.status(200).json({
            success: true,
            message: "Venue photo deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchVenuePhotos = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const venuePhotos = await VenuePhoto.findAll({
            where: {
                [Op.or]: [{ url: { [Op.iLike]: `%${query}%` } }],
            },
            ...associationIncludes.venuePhoto,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: venuePhotos,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
