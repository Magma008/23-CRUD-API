const { Op, Sequelize } = require("sequelize");
const { Cart } = require("../models");
const { validateCart } = require("../validation/cartValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createCart = async (req, res) => {
    try {
        const { error } = validateCart(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const cart = await Cart.create(req.body);
        res.status(201).json({
            success: true,
            message: "Cart has been created.",
            data: cart,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This cart already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Cart is either incorrect or uncompleted!",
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

exports.getAllCarts = async (req, res) => {
    try {
        const carts = await Cart.findAll({
            ...associationIncludes.cart,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the carts!",
            data: carts,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getCartById = async (req, res) => {
    try {
        const cart = await Cart.findByPk(req.params.id, {});

        if (!cart)
            return res.status(404).json({
                success: false,
                message: "Cart not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the cart!",
            data: cart,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateCart = async (req, res) => {
    try {
        const cart = await Cart.findByPk(req.params.id);

        if (!cart)
            return res.status(404).json({
                success: false,
                message: "Cart not found!",
            });

        const { error } = validateCart(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await cart.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the cart!",
            data: cart,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteCart = async (req, res) => {
    try {
        const cart = await Cart.findByPk(req.params.id);
        if (!cart)
            return res.status(404).json({
                success: false,
                message: "Cart not found",
            });

        await cart.destroy();
        res.status(200).json({
            success: true,
            message: "Cart deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchCarts = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const carts = await Cart.findAll({
            where: Sequelize.where(
                Sequelize.cast(Sequelize.col("Cart.id"), "TEXT"),
                { [Op.iLike]: `%${query}%` },
            ),
            ...associationIncludes.cart,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: carts,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
