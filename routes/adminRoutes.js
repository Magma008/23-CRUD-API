const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin management
 */

/**
 * @swagger
 * /admin/search:
 *   get:
 *     tags: [Admin]
 *     summary: Search admin by name or login
 *     description: Searching admin using name or login
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name or login)
 *     responses:
 *       200:
 *         description: The admin list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", adminController.searchAdmins);

/**
 * @swagger
 * /admin/postAdmin:
 *   post:
 *     tags: [Admin]
 *     summary: Creating a new admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashedPassword:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *               isCreator:
 *                 type: boolean
 *               hashedRefreshToken:
 *                 type: string
 *     responses:
 *       201:
 *         description: Admin has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postAdmin", adminController.createAdmin);

/**
 * @swagger
 * /admin/getAllAdmins:
 *   get:
 *     tags: [Admin]
 *     summary: Getting list of all admins
 *     responses:
 *       200:
 *         description: List of all admins has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllAdmins", adminController.getAllAdmins);

/**
 * @swagger
 * /admin/getAdmin/{id}:
 *   get:
 *     tags: [Admin]
 *     summary: Getting one admin by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Admin ID
 *     responses:
 *       200:
 *         description: Admin has been successfully found
 *       404:
 *         description: Unfortunately, admin hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAdmin/:id", adminController.getAdminById);

/**
 * @swagger
 * /admin/deleteAdmin/{id}:
 *   delete:
 *     tags: [Admin]
 *     summary: Deleting admin by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Admin ID
 *     responses:
 *       200:
 *         description: Admin has been deleted successfully
 *       404:
 *         description: Admin has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteAdmin/:id", adminController.deleteAdmin);

/**
 * @swagger
 * /admin/updateAdmin/{id}:
 *   put:
 *     tags: [Admin]
 *     summary: Updating admin by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Admin ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashedPassword:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *               isCreator:
 *                 type: boolean
 *               hashedRefreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Admin has been updated successfully
 *       404:
 *         description: Admin has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateAdmin/:id", adminController.updateAdmin);

module.exports = router;
