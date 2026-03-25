const express = require("express");
const router = express.Router();
const eventController = require("../controllers/eventController");

/**
 * @swagger
 * tags:
 *   name: Event
 *   description: Event management
 */

/**
 * @swagger
 * /event/search:
 *   get:
 *     tags: [Event]
 *     summary: Search event by name or info
 *     description: Searching event using name or info
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name or info)
 *     responses:
 *       200:
 *         description: The event list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", eventController.searchEvents);

/**
 * @swagger
 * /event/postEvent:
 *   post:
 *     tags: [Event]
 *     summary: Creating a new event
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               startDate:
 *                 type: string
 *               startTime:
 *                 type: string
 *               finishDate:
 *                 type: string
 *               finishTime:
 *                 type: string
 *               info:
 *                 type: string
 *               eventTypeId:
 *                 type: integer
 *               humanCategoryId:
 *                 type: integer
 *               venueId:
 *                 type: integer
 *               langId:
 *                 type: integer
 *               releaseDate:
 *                 type: string
 *     responses:
 *       201:
 *         description: Event has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postEvent", eventController.createEvent);

/**
 * @swagger
 * /event/getAllEvents:
 *   get:
 *     tags: [Event]
 *     summary: Getting list of all events
 *     responses:
 *       200:
 *         description: List of all events has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllEvents", eventController.getAllEvents);

/**
 * @swagger
 * /event/getEvent/{id}:
 *   get:
 *     tags: [Event]
 *     summary: Getting one event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event has been successfully found
 *       404:
 *         description: Unfortunately, event hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getEvent/:id", eventController.getEventById);

/**
 * @swagger
 * /event/deleteEvent/{id}:
 *   delete:
 *     tags: [Event]
 *     summary: Deleting event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event has been deleted successfully
 *       404:
 *         description: Event has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteEvent/:id", eventController.deleteEvent);

/**
 * @swagger
 * /event/updateEvent/{id}:
 *   put:
 *     tags: [Event]
 *     summary: Updating event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Event ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               startDate:
 *                 type: string
 *               startTime:
 *                 type: string
 *               finishDate:
 *                 type: string
 *               finishTime:
 *                 type: string
 *               info:
 *                 type: string
 *               eventTypeId:
 *                 type: integer
 *               humanCategoryId:
 *                 type: integer
 *               venueId:
 *                 type: integer
 *               langId:
 *                 type: integer
 *               releaseDate:
 *                 type: string
 *     responses:
 *       200:
 *         description: Event has been updated successfully
 *       404:
 *         description: Event has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateEvent/:id", eventController.updateEvent);

module.exports = router;
