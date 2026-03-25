const { Op } = require("sequelize");
const bcrypt = require("bcrypt");
const { Customer } = require("../models");
const { validateCustomer } = require("../validation/customerValidation");
const associationIncludes = require("../utils/associationIncludes");

const isBcryptHash = (value) => /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(value);

const buildHashedPayload = async (payload) => {
    const prepared = { ...payload };

    if (prepared.hashedPassword && !isBcryptHash(prepared.hashedPassword)) {
        prepared.hashedPassword = await bcrypt.hash(prepared.hashedPassword, 10);
    }

    if (prepared.hashedRefreshToken && !isBcryptHash(prepared.hashedRefreshToken)) {
        prepared.hashedRefreshToken = await bcrypt.hash(prepared.hashedRefreshToken, 10);
    }

    return prepared;
};

exports.createCustomer = async (req, res) => {
    try {
        const { error } = validateCustomer(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const payload = await buildHashedPayload(req.body);
        const customer = await Customer.create(payload);
        res.status(201).json({
            success: true,
            message: "Customer has been created.",
            data: customer,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This customer already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Customer is either incorrect or uncompleted!",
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

exports.getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.findAll({
            ...associationIncludes.customer,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the customers!",
            data: customers,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id, {
            ...associationIncludes.customer,
        });

        if (!customer)
            return res.status(404).json({
                success: false,
                message: "Customer not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the customer!",
            data: customer,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);

        if (!customer)
            return res.status(404).json({
                success: false,
                message: "Customer not found!",
            });

        const { error } = validateCustomer(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        const payload = await buildHashedPayload(req.body);
        await customer.update(payload);
        res.status(200).json({
            success: true,
            message: "Successfully updated the customer!",
            data: customer,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);
        if (!customer)
            return res.status(404).json({
                success: false,
                message: "Customer not found",
            });

        await customer.destroy();
        res.status(200).json({
            success: true,
            message: "Customer deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchCustomers = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const customers = await Customer.findAll({
            where: {
                [Op.or]: [
                    { firstName: { [Op.iLike]: `%${query}%` } },
                    { lastName: { [Op.iLike]: `%${query}%` } },
                    { email: { [Op.iLike]: `%${query}%` } },
                ],
            },
            ...associationIncludes.customer,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: customers,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
