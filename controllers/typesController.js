const { Op } = require("sequelize");
const { Types } = require("../models");
const { validateTypes } = require("../validation/typesValidation");

// + Creating Type
exports.createType = async (req, res) => {
    try {
        const { error } = validateTypes(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const type = await Types.create(req.body);
        res.status(201).json({
            success: true,
            message: "Type has been created.",
            data: type,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This type already exits!"
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Type is either incorrect or uncompleted!",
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


// + Getting all of the types
exports.getAllTypes = async (req, res) => {
    try {
        const types = await Types.findAll({
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the types!",
            data: types,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Getting one type by ID
exports.getTypeById = async (req, res) => {
    try {
        const type = await Types.findByPk(req.params.id, {
        });

        if (!type) return res.status(404).json({
            success: false,
            message: "Type not found!"
        });
        res.status(200).json({
            success: true,
            message: "Successfully got the type!",
            data: type,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Updating type
exports.updateType = async (req, res) => {
    try {
        const type = await Types.findByPk(req.params.id);

        if (!type) return res.status(404).json({
            success: false,
            message: "Type not found!"
        });

        const { error } = validateTypes(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await type.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the type!",
            data: type,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Deleting type
exports.deleteType = async (req, res) => {
    try {
        const type = await Types.findByPk(req.params.id);
        if (!type) return res.status(404).json({
            success: false,
            message: "Type not found",
        });

        await type.destroy();
        res.status(200).json({
            success: true,
            message: "Type deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};

// + Searching types
exports.searchTypes = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const types = await Types.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: types
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};