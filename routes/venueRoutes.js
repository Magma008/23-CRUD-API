const express = require("express");
const router = express.Router();
const venueController = require("../controllers/venueController");

/**
 * @swagger
 * tags:
 *   name: Venue
 *   description: Venue management
 */

/**
 * @swagger
 * /venue/search:
 *   get:
 *     tags: [Venue]
 *     summary: Search venue by name or address
 *     description: Searching venue using name or address
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name or address)
 *     responses:
 *       200:
 *         description: The venue list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", venueController.searchVenues);

/**
 * @swagger
 * /venue/postVenue:
 *   post:
 *     tags: [Venue]
 *     summary: Creating a new venue
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               venueSchema:
 *                 type: string
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Venue has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postVenue", venueController.createVenue);

/**
 * @swagger
 * /venue/getAllVenues:
 *   get:
 *     tags: [Venue]
 *     summary: Getting list of all venues
 *     responses:
 *       200:
 *         description: List of all venues has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllVenues", venueController.getAllVenues);

/**
 * @swagger
 * /venue/getVenue/{id}:
 *   get:
 *     tags: [Venue]
 *     summary: Getting one venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue ID
 *     responses:
 *       200:
 *         description: Venue has been successfully found
 *       404:
 *         description: Unfortunately, venue hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getVenue/:id", venueController.getVenueById);

/**
 * @swagger
 * /venue/deleteVenue/{id}:
 *   delete:
 *     tags: [Venue]
 *     summary: Deleting venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue ID
 *     responses:
 *       200:
 *         description: Venue has been deleted successfully
 *       404:
 *         description: Venue has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteVenue/:id", venueController.deleteVenue);

/**
 * @swagger
 * /venue/updateVenue/{id}:
 *   put:
 *     tags: [Venue]
 *     summary: Updating venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               venueSchema:
 *                 type: string
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Venue has been updated successfully
 *       404:
 *         description: Venue has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateVenue/:id", venueController.updateVenue);

module.exports = router;
