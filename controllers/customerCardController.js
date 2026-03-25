const { Op } = require("sequelize");
const { CustomerCard } = require("../models");
const { validateCustomerCard } = require("../validation/customerCardValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createCustomerCard = async (req, res) => {
    try {
        const { error } = validateCustomerCard(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const customerCard = await CustomerCard.create(req.body);
        res.status(201).json({
            success: true,
            message: "Customer card has been created.",
            data: customerCard,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This customer card already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Customer card is either incorrect or uncompleted!",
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

exports.getAllCustomerCards = async (req, res) => {
    try {
        const customerCards = await CustomerCard.findAll({
            ...associationIncludes.customerCard,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the customer cards!",
            data: customerCards,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getCustomerCardById = async (req, res) => {
    try {
        const customerCard = await CustomerCard.findByPk(req.params.id, {
            ...associationIncludes.customerCard,
        });

        if (!customerCard)
            return res.status(404).json({
                success: false,
                message: "Customer card not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the customer card!",
            data: customerCard,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateCustomerCard = async (req, res) => {
    try {
        const customerCard = await CustomerCard.findByPk(req.params.id);

        if (!customerCard)
            return res.status(404).json({
                success: false,
                message: "Customer card not found!",
            });

        const { error } = validateCustomerCard(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await customerCard.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the customer card!",
            data: customerCard,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteCustomerCard = async (req, res) => {
    try {
        const customerCard = await CustomerCard.findByPk(req.params.id);
        if (!customerCard)
            return res.status(404).json({
                success: false,
                message: "Customer card not found",
            });

        await customerCard.destroy();
        res.status(200).json({
            success: true,
            message: "Customer card deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchCustomerCards = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const customerCards = await CustomerCard.findAll({
            where: {
                [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
            },
            ...associationIncludes.customerCard,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: customerCards,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
