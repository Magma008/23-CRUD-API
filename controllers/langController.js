const { Op } = require("sequelize");
const { Lang } = require("../models");
const { validateLang } = require("../validation/langValidation");

// + Creating Lang
exports.createLang = async (req, res) => {
    try {
        const { error } = validateLang(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const lang = await Lang.create(req.body);
        res.status(201).json({
            success: true,
            message: "Lang has been created.",
            data: lang,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This lang already exits!"
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Lang is either incorrect or uncompleted!",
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


// + Getting all of the langs
exports.getAllLangs = async (req, res) => {
    try {
        const langs = await Lang.findAll({
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the langs!",
            data: langs,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Getting one lang by ID
exports.getLangById = async (req, res) => {
    try {
        const lang = await Lang.findByPk(req.params.id, {
        });

        if (!lang) return res.status(404).json({
            success: false,
            message: "Lang not found!"
        });
        res.status(200).json({
            success: true,
            message: "Successfully got the lang!",
            data: lang,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Updating lang
exports.updateLang = async (req, res) => {
    try {
        const lang = await Lang.findByPk(req.params.id);

        if (!lang) return res.status(404).json({
            success: false,
            message: "Lang not found!"
        });

        const { error } = validateLang(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await lang.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the lang!",
            data: lang,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};


// + Deleting lang
exports.deleteLang = async (req, res) => {
    try {
        const lang = await Lang.findByPk(req.params.id);
        if (!lang) return res.status(404).json({
            success: false,
            message: "Lang not found",
        });

        await lang.destroy();
        res.status(200).json({
            success: true,
            message: "Lang deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};

// + Searching langs
exports.searchLangs = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const langs = await Lang.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: langs
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`
        });
    }
};