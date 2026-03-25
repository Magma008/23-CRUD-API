const { Op } = require("sequelize");
const { DeliveryMethod } = require("../models");
const { validateDeliveryMethod } = require("../validation/deliveryMethodValidation");

exports.createDeliveryMethod = async (req, res) => {
    try {
        const { error } = validateDeliveryMethod(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const deliveryMethod = await DeliveryMethod.create(req.body);
        res.status(201).json({
            success: true,
            message: "Delivery method has been created.",
            data: deliveryMethod,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This delivery method already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Delivery method is either incorrect or uncompleted!",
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

exports.getAllDeliveryMethods = async (req, res) => {
    try {
        const deliveryMethods = await DeliveryMethod.findAll({});
        res.status(200).json({
            success: true,
            message: "Successfully got all of the delivery methods!",
            data: deliveryMethods,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getDeliveryMethodById = async (req, res) => {
    try {
        const deliveryMethod = await DeliveryMethod.findByPk(req.params.id, {});

        if (!deliveryMethod)
            return res.status(404).json({
                success: false,
                message: "Delivery method not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the delivery method!",
            data: deliveryMethod,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateDeliveryMethod = async (req, res) => {
    try {
        const deliveryMethod = await DeliveryMethod.findByPk(req.params.id);

        if (!deliveryMethod)
            return res.status(404).json({
                success: false,
                message: "Delivery method not found!",
            });

        const { error } = validateDeliveryMethod(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await deliveryMethod.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the delivery method!",
            data: deliveryMethod,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteDeliveryMethod = async (req, res) => {
    try {
        const deliveryMethod = await DeliveryMethod.findByPk(req.params.id);
        if (!deliveryMethod)
            return res.status(404).json({
                success: false,
                message: "Delivery method not found",
            });

        await deliveryMethod.destroy();
        res.status(200).json({
            success: true,
            message: "Delivery method deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchDeliveryMethods = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const deliveryMethods = await DeliveryMethod.findAll({
            where: {
                [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
            },
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: deliveryMethods,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
