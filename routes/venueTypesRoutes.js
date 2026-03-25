const express = require("express");
const router = express.Router();
const venueTypesController = require("../controllers/venueTypesController");

/**
 * @swagger
 * tags:
 *   name: VenueTypes
 *   description: Venue and type junction
 */

/**
 * @swagger
 * /venueTypes/search:
 *   get:
 *     tags: [VenueTypes]
 *     summary: Search venue type link by id
 *     description: Searching venue type link using id
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (id)
 *     responses:
 *       200:
 *         description: The venue type list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", venueTypesController.searchVenueTypes);

/**
 * @swagger
 * /venueTypes/postVenueTypes:
 *   post:
 *     tags: [VenueTypes]
 *     summary: Creating a new venue type link
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Venue type link has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postVenueTypes", venueTypesController.createVenueTypes);

/**
 * @swagger
 * /venueTypes/getAllVenueTypes:
 *   get:
 *     tags: [VenueTypes]
 *     summary: Getting list of all venue type links
 *     responses:
 *       200:
 *         description: List of all venue type links has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllVenueTypes", venueTypesController.getAllVenueTypes);

/**
 * @swagger
 * /venueTypes/getVenueTypes/{id}:
 *   get:
 *     tags: [VenueTypes]
 *     summary: Getting one venue type link by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue type link ID
 *     responses:
 *       200:
 *         description: Venue type link has been successfully found
 *       404:
 *         description: Unfortunately, venue type link hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getVenueTypes/:id", venueTypesController.getVenueTypesById);

/**
 * @swagger
 * /venueTypes/deleteVenueTypes/{id}:
 *   delete:
 *     tags: [VenueTypes]
 *     summary: Deleting venue type link by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue type link ID
 *     responses:
 *       200:
 *         description: Venue type link has been deleted successfully
 *       404:
 *         description: Venue type link has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteVenueTypes/:id", venueTypesController.deleteVenueTypes);

/**
 * @swagger
 * /venueTypes/updateVenueTypes/{id}:
 *   put:
 *     tags: [VenueTypes]
 *     summary: Updating venue type link by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue type link ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Venue type link has been updated successfully
 *       404:
 *         description: Venue type link has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateVenueTypes/:id", venueTypesController.updateVenueTypes);

module.exports = router;
