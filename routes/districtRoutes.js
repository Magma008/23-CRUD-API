const express = require("express");
const router = express.Router();
const districtController = require("../controllers/districtController");

/**
 * @swagger
 * tags:
 *   name: District
 *   description: District management
 */

/**
 * @swagger
 * /district/search:
 *   get:
 *     tags: [District]
 *     summary: Search district by name
 *     description: Searching district using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The district list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", districtController.searchDistricts);

/**
 * @swagger
 * /district/postDistrict:
 *   post:
 *     tags: [District]
 *     summary: Creating a new district
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               regionId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: District has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postDistrict", districtController.createDistrict);

/**
 * @swagger
 * /district/getAllDistricts:
 *   get:
 *     tags: [District]
 *     summary: Getting list of all districts
 *     responses:
 *       200:
 *         description: List of all districts has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllDistricts", districtController.getAllDistricts);

/**
 * @swagger
 * /district/getDistrict/{id}:
 *   get:
 *     tags: [District]
 *     summary: Getting one district by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: District ID
 *     responses:
 *       200:
 *         description: District has been successfully found
 *       404:
 *         description: Unfortunately, district hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getDistrict/:id", districtController.getDistrictById);

/**
 * @swagger
 * /district/deleteDistrict/{id}:
 *   delete:
 *     tags: [District]
 *     summary: Deleting district by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: District ID
 *     responses:
 *       200:
 *         description: District has been deleted successfully
 *       404:
 *         description: District has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteDistrict/:id", districtController.deleteDistrict);

/**
 * @swagger
 * /district/updateDistrict/{id}:
 *   put:
 *     tags: [District]
 *     summary: Updating district by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: District ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               regionId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: District has been updated successfully
 *       404:
 *         description: District has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateDistrict/:id", districtController.updateDistrict);

module.exports = router;
