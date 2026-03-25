const { Op } = require("sequelize");
const { District } = require("../models");
const { validateDistrict } = require("../validation/districtValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createDistrict = async (req, res) => {
    try {
        const { error } = validateDistrict(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const district = await District.create(req.body);
        res.status(201).json({
            success: true,
            message: "District has been created.",
            data: district,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This district already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "District is either incorrect or uncompleted!",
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

exports.getAllDistricts = async (req, res) => {
    try {
        const districts = await District.findAll({
            ...associationIncludes.district,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the districts!",
            data: districts,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getDistrictById = async (req, res) => {
    try {
        const district = await District.findByPk(req.params.id, {
            ...associationIncludes.district,
        });

        if (!district)
            return res.status(404).json({
                success: false,
                message: "District not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the district!",
            data: district,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateDistrict = async (req, res) => {
    try {
        const district = await District.findByPk(req.params.id);

        if (!district)
            return res.status(404).json({
                success: false,
                message: "District not found!",
            });

        const { error } = validateDistrict(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await district.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the district!",
            data: district,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteDistrict = async (req, res) => {
    try {
        const district = await District.findByPk(req.params.id);
        if (!district)
            return res.status(404).json({
                success: false,
                message: "District not found",
            });

        await district.destroy();
        res.status(200).json({
            success: true,
            message: "District deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchDistricts = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const districts = await District.findAll({
            where: {
                [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
            },
            ...associationIncludes.district,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: districts,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
