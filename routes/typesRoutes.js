const express = require("express");
const router = express.Router();
const typesController = require("../controllers/typesController");

/**
 * @swagger
 * tags:
 *   name: Type
 *   description: Type management
 */

/**
 * @swagger
 * /type/search:
 *   get:
 *     tags: [Type]
 *     summary: Search type by name
 *     description: Searching type using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The type list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", typesController.searchTypes);

/**
 * @swagger
 * /type/postType:
 *   post:
 *     tags: [Type]
 *     summary: Creating a new type
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Type has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postType", typesController.createType);

/**
 * @swagger
 * /type/getAllTypes:
 *   get:
 *     tags: [Type]
 *     summary: Getting list of all types
 *     responses:
 *       200:
 *         description: List of all types has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllTypes", typesController.getAllTypes);

/**
 * @swagger
 * /type/getType/{id}:
 *   get:
 *     tags: [Type]
 *     summary: Getting one type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Type ID
 *     responses:
 *       200:
 *         description: Type has been successfully found
 *       404:
 *         description: Unfortunately, type hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getType/:id", typesController.getTypeById);

/**
 * @swagger
 * /type/deleteType/{id}:
 *   delete:
 *     tags: [Type]
 *     summary: Deleting type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Type ID
 *     responses:
 *       200:
 *         description: Type has been deleted successfully
 *       404:
 *         description: Type has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteType/:id", typesController.deleteType);

/**
 * @swagger
 * /type/updateType/{id}:
 *   put:
 *     tags: [Type]
 *     summary: Updating type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Type ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Type has been updated successfully
 *       404:
 *         description: Type has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateType/:id", typesController.updateType);

module.exports = router;