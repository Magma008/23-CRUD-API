const express = require("express");
const router = express.Router();
const regionController = require("../controllers/regionController");

/**
 * @swagger
 * tags:
 *   name: Region
 *   description: Region management
 */

/**
 * @swagger
 * /region/search:
 *   get:
 *     tags: [Region]
 *     summary: Search region by name
 *     description: Searching region using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The Region list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", regionController.searchRegions);

/**
 * @swagger
 * /region/postRegion:
 *   post:
 *     tags: [Region]
 *     summary: Creating a new region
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
 *         description: Region has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postRegion", regionController.createRegion);

/**
 * @swagger
 * /region/getAllRegions:
 *   get:
 *     tags: [Region]
 *     summary: Getting list of all regions
 *     responses:
 *       200:
 *         description: List of all regions has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllRegions", regionController.getAllRegions);

/**
 * @swagger
 * /region/getRegion/{id}:
 *   get:
 *     tags: [Region]
 *     summary: Getting one region by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Region ID
 *     responses:
 *       200:
 *         description: Region has been successfully found
 *       404:
 *         description: Unfortunately, region hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getRegion/:id", regionController.getRegionById);

/**
 * @swagger
 * /region/deleteRegion/{id}:
 *   delete:
 *     tags: [Region]
 *     summary: Deleting region by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Region ID
 *     responses:
 *       200:
 *         description: Region has been deleted successfully
 *       404:
 *         description: Region has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteRegion/:id", regionController.deleteRegion);

/**
 * @swagger
 * /region/updateRegion/{id}:
 *   put:
 *     tags: [Region]
 *     summary: Updating region by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Region ID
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
 *         description: Region has been updated successfully
 *       404:
 *         description: Region has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateRegion/:id", regionController.updateRegion);

module.exports = router;