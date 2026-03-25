const { Op, Sequelize } = require("sequelize");
const { CartItem } = require("../models");
const { validateCartItem } = require("../validation/cartItemValidation");
const associationIncludes = require("../utils/associationIncludes");

exports.createCartItem = async (req, res) => {
    try {
        const { error } = validateCartItem(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const cartItem = await CartItem.create(req.body);
        res.status(201).json({
            success: true,
            message: "Cart item has been created.",
            data: cartItem,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This cart item already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Cart item is either incorrect or uncompleted!",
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

exports.getAllCartItems = async (req, res) => {
    try {
        const cartItems = await CartItem.findAll({
            ...associationIncludes.cartItem,
        });
        res.status(200).json({
            success: true,
            message: "Successfully got all of the cart items!",
            data: cartItems,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getCartItemById = async (req, res) => {
    try {
        const cartItem = await CartItem.findByPk(req.params.id, {
            ...associationIncludes.cartItem,
        });

        if (!cartItem)
            return res.status(404).json({
                success: false,
                message: "Cart item not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the cart item!",
            data: cartItem,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateCartItem = async (req, res) => {
    try {
        const cartItem = await CartItem.findByPk(req.params.id);

        if (!cartItem)
            return res.status(404).json({
                success: false,
                message: "Cart item not found!",
            });

        const { error } = validateCartItem(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        await cartItem.update(req.body);
        res.status(200).json({
            success: true,
            message: "Successfully updated the cart item!",
            data: cartItem,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteCartItem = async (req, res) => {
    try {
        const cartItem = await CartItem.findByPk(req.params.id);
        if (!cartItem)
            return res.status(404).json({
                success: false,
                message: "Cart item not found",
            });

        await cartItem.destroy();
        res.status(200).json({
            success: true,
            message: "Cart item deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchCartItems = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const cartItems = await CartItem.findAll({
            where: Sequelize.where(
                Sequelize.cast(Sequelize.col("CartItem.id"), "TEXT"),
                { [Op.iLike]: `%${query}%` },
            ),
            ...associationIncludes.cartItem,
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: cartItems,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
