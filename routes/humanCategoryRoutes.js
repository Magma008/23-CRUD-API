const express = require("express");
const router = express.Router();
const humanCategoryController = require("../controllers/humanCategoryController");

/**
 * @swagger
 * tags:
 *   name: HumanCategory
 *   description: Human category management
 */

/**
 * @swagger
 * /humanCategory/search:
 *   get:
 *     tags: [HumanCategory]
 *     summary: Search human category by name
 *     description: Searching human category using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The human category list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", humanCategoryController.searchHumanCategories);

/**
 * @swagger
 * /humanCategory/postHumanCategory:
 *   post:
 *     tags: [HumanCategory]
 *     summary: Creating a new human category
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               startAge:
 *                 type: integer
 *               finishAge:
 *                 type: integer
 *               gender:
 *                 type: string
 *     responses:
 *       201:
 *         description: Human category has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postHumanCategory", humanCategoryController.createHumanCategory);

/**
 * @swagger
 * /humanCategory/getAllHumanCategories:
 *   get:
 *     tags: [HumanCategory]
 *     summary: Getting list of all human categories
 *     responses:
 *       200:
 *         description: List of all human categories has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllHumanCategories", humanCategoryController.getAllHumanCategories);

/**
 * @swagger
 * /humanCategory/getHumanCategory/{id}:
 *   get:
 *     tags: [HumanCategory]
 *     summary: Getting one human category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Human category ID
 *     responses:
 *       200:
 *         description: Human category has been successfully found
 *       404:
 *         description: Unfortunately, human category hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getHumanCategory/:id", humanCategoryController.getHumanCategoryById);

/**
 * @swagger
 * /humanCategory/deleteHumanCategory/{id}:
 *   delete:
 *     tags: [HumanCategory]
 *     summary: Deleting human category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Human category ID
 *     responses:
 *       200:
 *         description: Human category has been deleted successfully
 *       404:
 *         description: Human category has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteHumanCategory/:id", humanCategoryController.deleteHumanCategory);

/**
 * @swagger
 * /humanCategory/updateHumanCategory/{id}:
 *   put:
 *     tags: [HumanCategory]
 *     summary: Updating human category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Human category ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               startAge:
 *                 type: integer
 *               finishAge:
 *                 type: integer
 *               gender:
 *                 type: string
 *     responses:
 *       200:
 *         description: Human category has been updated successfully
 *       404:
 *         description: Human category has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateHumanCategory/:id", humanCategoryController.updateHumanCategory);

module.exports = router;
