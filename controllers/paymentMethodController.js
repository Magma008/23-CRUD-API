const { Op } = require("sequelize");
const { PaymentMethod } = require("../models");
const { validatePaymentMethod } = require("../validation/paymentMethodValidation");

exports.createPaymentMethod = async (req, res) => {
    try {
        const { error } = validatePaymentMethod(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const paymentMethod = await PaymentMethod.create(req.body);
        res.status(201).json({
            success: true,
            message: "Payment method has been created.",
            data: paymentMethod,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This payment method already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Payment method is either incorrect or uncompleted!",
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

exports.getAllPaymentMethods = async (req, res) => {
    try {
        const paymentMethods = await PaymentMethod.findAll({});
        res.status(200).json({
            success: true,
            message: "Successfully got all of the payment methods!",
            data: paymentMethods,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getPaymentMethodById = async (req, res) => {
    try {
        const paymentMethod = await PaymentMethod.findByPk(req.params.id, {});

        if (!paymentMethod)
            return res.status(404).json({
                success: false,
                message: "Payment method not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the payment method!",
            data: paymentMethod,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updatePaymentMethod = async (req, res) => {
    try {
        const paymentMethod = await PaymentMethod.findByPk(req.params.id);

        if (!paymentMethod)
            return res.status(404).json({
                success: false,
                message: "Payment method not found!",
            });

        const { error } = validatePaymentMethod(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await paymentMethod.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the payment method!",
            data: paymentMethod,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deletePaymentMethod = async (req, res) => {
    try {
        const paymentMethod = await PaymentMethod.findByPk(req.params.id);
        if (!paymentMethod)
            return res.status(404).json({
                success: false,
                message: "Payment method not found",
            });

        await paymentMethod.destroy();
        res.status(200).json({
            success: true,
            message: "Payment method deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchPaymentMethods = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const paymentMethods = await PaymentMethod.findAll({
            where: {
                [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
            },
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: paymentMethods,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
