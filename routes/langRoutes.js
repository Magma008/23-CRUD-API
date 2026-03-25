const express = require("express");
const router = express.Router();
const langController = require("../controllers/langController");

/**
 * @swagger
 * tags:
 *   name: Lang
 *   description: Lang management
 */

/**
 * @swagger
 * /lang/search:
 *   get:
 *     tags: [Lang]
 *     summary: Search lang by name
 *     description: Searching lang using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The lang list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", langController.searchLangs);

/**
 * @swagger
 * /lang/postLang:
 *   post:
 *     tags: [Lang]
 *     summary: Creating a new lang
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
 *         description: Lang has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postLang", langController.createLang);

/**
 * @swagger
 * /lang/getAllLangs:
 *   get:
 *     tags: [Lang]
 *     summary: Getting list of all langs
 *     responses:
 *       200:
 *         description: List of all langs has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllLangs", langController.getAllLangs);

/**
 * @swagger
 * /lang/getLang/{id}:
 *   get:
 *     tags: [Lang]
 *     summary: Getting one lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Lang ID
 *     responses:
 *       200:
 *         description: Lang has been successfully found
 *       404:
 *         description: Unfortunately, lang hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getLang/:id", langController.getLangById);

/**
 * @swagger
 * /lang/deleteLang/{id}:
 *   delete:
 *     tags: [Lang]
 *     summary: Deleting lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Lang ID
 *     responses:
 *       200:
 *         description: Lang has been deleted successfully
 *       404:
 *         description: Lang has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteLang/:id", langController.deleteLang);

/**
 * @swagger
 * /lang/updateLang/{id}:
 *   put:
 *     tags: [Lang]
 *     summary: Updating lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Lang ID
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
 *         description: Lang has been updated successfully
 *       404:
 *         description: Lang has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateLang/:id", langController.updateLang);

module.exports = router;