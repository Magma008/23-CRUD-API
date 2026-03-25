const { Op } = require("sequelize");
const { CustomerAddress } = require("../models");
const { validateCustomerAddress } = require("../validation/customerAddressValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createCustomerAddress = async (req, res) => {
    try {
        const { error } = validateCustomerAddress(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const customerAddress = await CustomerAddress.create(req.body);
        res.status(201).json({
            success: true,
            message: "Customer address has been created.",
            data: customerAddress,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This customer address already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Customer address is either incorrect or uncompleted!",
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

exports.getAllCustomerAddresses = async (req, res) => {
    try {
        const customerAddresses = await CustomerAddress.findAll({
            ...associationIncludes.customerAddress,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the customer addresses!",
            data: customerAddresses,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getCustomerAddressById = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id, {
            ...associationIncludes.customerAddress,
        });

        if (!customerAddress)
            return res.status(404).json({
                success: false,
                message: "Customer address not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the customer address!",
            data: customerAddress,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateCustomerAddress = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id);

        if (!customerAddress)
            return res.status(404).json({
                success: false,
                message: "Customer address not found!",
            });

        const { error } = validateCustomerAddress(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await customerAddress.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the customer address!",
            data: customerAddress,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteCustomerAddress = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id);
        if (!customerAddress)
            return res.status(404).json({
                success: false,
                message: "Customer address not found",
            });

        await customerAddress.destroy();
        res.status(200).json({
            success: true,
            message: "Customer address deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchCustomerAddresses = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const customerAddresses = await CustomerAddress.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { street: { [Op.iLike]: `%${query}%` } },
                ],
            },
            ...associationIncludes.customerAddress,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: customerAddresses,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
