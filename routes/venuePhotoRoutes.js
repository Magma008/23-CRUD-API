const express = require("express");
const router = express.Router();
const venuePhotoController = require("../controllers/venuePhotoController");

/**
 * @swagger
 * tags:
 *   name: VenuePhoto
 *   description: Venue photo management
 */

/**
 * @swagger
 * /venuePhoto/search:
 *   get:
 *     tags: [VenuePhoto]
 *     summary: Search venue photo by url
 *     description: Searching venue photo using url
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (url)
 *     responses:
 *       200:
 *         description: The venue photo list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", venuePhotoController.searchVenuePhotos);

/**
 * @swagger
 * /venuePhoto/postVenuePhoto:
 *   post:
 *     tags: [VenuePhoto]
 *     summary: Creating a new venue photo
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       201:
 *         description: Venue photo has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postVenuePhoto", venuePhotoController.createVenuePhoto);

/**
 * @swagger
 * /venuePhoto/getAllVenuePhotos:
 *   get:
 *     tags: [VenuePhoto]
 *     summary: Getting list of all venue photos
 *     responses:
 *       200:
 *         description: List of all venue photos has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllVenuePhotos", venuePhotoController.getAllVenuePhotos);

/**
 * @swagger
 * /venuePhoto/getVenuePhoto/{id}:
 *   get:
 *     tags: [VenuePhoto]
 *     summary: Getting one venue photo by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue photo ID
 *     responses:
 *       200:
 *         description: Venue photo has been successfully found
 *       404:
 *         description: Unfortunately, venue photo hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getVenuePhoto/:id", venuePhotoController.getVenuePhotoById);

/**
 * @swagger
 * /venuePhoto/deleteVenuePhoto/{id}:
 *   delete:
 *     tags: [VenuePhoto]
 *     summary: Deleting venue photo by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue photo ID
 *     responses:
 *       200:
 *         description: Venue photo has been deleted successfully
 *       404:
 *         description: Venue photo has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteVenuePhoto/:id", venuePhotoController.deleteVenuePhoto);

/**
 * @swagger
 * /venuePhoto/updateVenuePhoto/{id}:
 *   put:
 *     tags: [VenuePhoto]
 *     summary: Updating venue photo by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue photo ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: Venue photo has been updated successfully
 *       404:
 *         description: Venue photo has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateVenuePhoto/:id", venuePhotoController.updateVenuePhoto);

module.exports = router;
