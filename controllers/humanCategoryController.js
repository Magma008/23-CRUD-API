const { Op } = require("sequelize");
const { HumanCategory } = require("../models");
const { validateHumanCategory } = require("../validation/humanCategoryValidation");

exports.createHumanCategory = async (req, res) => {
    try {
        const { error } = validateHumanCategory(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const humanCategory = await HumanCategory.create(req.body);
        res.status(201).json({
            success: true,
            message: "Human category has been created.",
            data: humanCategory,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This human category already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Human category is either incorrect or uncompleted!",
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

exports.getAllHumanCategories = async (req, res) => {
    try {
        const humanCategories = await HumanCategory.findAll({});
        res.status(200).json({
            success: true,
            message: "Successfully got all of the human categories!",
            data: humanCategories,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getHumanCategoryById = async (req, res) => {
    try {
        const humanCategory = await HumanCategory.findByPk(req.params.id, {});

        if (!humanCategory)
            return res.status(404).json({
                success: false,
                message: "Human category not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the human category!",
            data: humanCategory,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateHumanCategory = async (req, res) => {
    try {
        const humanCategory = await HumanCategory.findByPk(req.params.id);

        if (!humanCategory)
            return res.status(404).json({
                success: false,
                message: "Human category not found!",
            });

        const { error } = validateHumanCategory(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await humanCategory.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the human category!",
            data: humanCategory,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteHumanCategory = async (req, res) => {
    try {
        const humanCategory = await HumanCategory.findByPk(req.params.id);
        if (!humanCategory)
            return res.status(404).json({
                success: false,
                message: "Human category not found",
            });

        await humanCategory.destroy();
        res.status(200).json({
            success: true,
            message: "Human category deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchHumanCategories = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const humanCategories = await HumanCategory.findAll({
            where: {
                [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
            },
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: humanCategories,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
