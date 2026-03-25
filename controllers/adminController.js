const { Op } = require("sequelize");
const bcrypt = require("bcrypt");
const { Admin } = require("../models");
const { validateAdmin } = require("../validation/adminValidation");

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

exports.createAdmin = async (req, res) => {
    try {
        const { error } = validateAdmin(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        const payload = await buildHashedPayload(req.body);
        const admin = await Admin.create(payload);
        res.status(201).json({
            success: true,
            message: "Admin has been created.",
            data: admin,
        });
    } catch (error) {
        console.error("Server error:", error);

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(400).json({
                success: false,
                message: "This admin already exits!",
            });
        }

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: "Admin is either incorrect or uncompleted!",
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

exports.getAllAdmins = async (req, res) => {
    try {
        const admins = await Admin.findAll({});
        res.status(200).json({
            success: true,
            message: "Successfully got all of the admins!",
            data: admins,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.getAdminById = async (req, res) => {
    try {
        const admin = await Admin.findByPk(req.params.id, {});

        if (!admin)
            return res.status(404).json({
                success: false,
                message: "Admin not found!",
            });
        res.status(200).json({
            success: true,
            message: "Successfully got the admin!",
            data: admin,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.updateAdmin = async (req, res) => {
    try {
        const admin = await Admin.findByPk(req.params.id);

        if (!admin)
            return res.status(404).json({
                success: false,
                message: "Admin not found!",
            });

        const { error } = validateAdmin(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation Error!",
                errors: error.details.map((err) => err.message),
            });
        }

        const payload = await buildHashedPayload(req.body);
        await admin.update(payload);
        res.status(200).json({
            success: true,
            message: "Successfully updated the admin!",
            data: admin,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.deleteAdmin = async (req, res) => {
    try {
        const admin = await Admin.findByPk(req.params.id);
        if (!admin)
            return res.status(404).json({
                success: false,
                message: "Admin not found",
            });

        await admin.destroy();
        res.status(200).json({
            success: true,
            message: "Admin deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};

exports.searchAdmins = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query)
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });

        const admins = await Admin.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { login: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).json({
            success: true,
            message: "Successfully found results:",
            data: admins,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Server error: ${error.message}`,
        });
    }
};
