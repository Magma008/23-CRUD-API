const { Op } = require("sequelize");
const { Region } = require("../models");
const { validateRegion } = require("../validation/regionValidation");
const associationIncludes = require("../utils/associationIncludes");

// + Creating Region
exports.createRegion = async (req, res) => {
    try {
        const { error } = validateRegion(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const region = await Region.create(req.body);
        res.status(201).json({
            success: true,
            message: "Region has been created.",
            data: region,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This region already exits!"
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Region is either incorrect or uncompleted!",
                errors: error.errors.map((e) => e.message)
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};


// + Getting all of the regions
exports.getAllRegions = async (req, res) => {
    try {
        const regions = await Region.findAll({
            ...associationIncludes.region,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the regions!",
            data: regions,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Getting one region by ID
exports.getRegionById = async (req, res) => {
    try {
        const region = await Region.findByPk(req.params.id, {
            ...associationIncludes.region,
        });

        if (!region) return res.status(404).json({
            success: false,
            message: "Region not found!"
        });
        res.status(200).json({
            success: true,
            message: "Successfully got the region!",
            data: region,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Updating region
exports.updateRegion = async (req, res) => {
    try {
        const region = await Region.findByPk(req.params.id);

        if (!region) return res.status(404).json({
            success: false,
            message: "Region not found!"
        });

        const { error } = validateRegion(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await region.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the region!",
            data: region,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Deleting region
exports.deleteRegion = async (req, res) => {
    try {
        const region = await Region.findByPk(req.params.id);
        if (!region) return res.status(404).json({
            success: false,
            message: "Region not found",
        });

        await region.destroy();
        res.status(200).json({
            success: true,
            message: "Region deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};

// + Searching regions
exports.searchRegions = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const regions = await Region.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                ],
            },
            ...associationIncludes.region,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: regions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};