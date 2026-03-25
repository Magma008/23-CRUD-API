const express = require("express");
const router = express.Router();
const eventTypeController = require("../controllers/eventTypeController");

/**
 * @swagger
 * tags:
 *   name: EventType
 *   description: Event type management
 */

/**
 * @swagger
 * /eventType/search:
 *   get:
 *     tags: [EventType]
 *     summary: Search event type by name
 *     description: Searching event type using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The event type list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", eventTypeController.searchEventTypes);

/**
 * @swagger
 * /eventType/postEventType:
 *   post:
 *     tags: [EventType]
 *     summary: Creating a new event type
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               parentEventTypeId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Event type has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postEventType", eventTypeController.createEventType);

/**
 * @swagger
 * /eventType/getAllEventTypes:
 *   get:
 *     tags: [EventType]
 *     summary: Getting list of all event types
 *     responses:
 *       200:
 *         description: List of all event types has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllEventTypes", eventTypeController.getAllEventTypes);

/**
 * @swagger
 * /eventType/getEventType/{id}:
 *   get:
 *     tags: [EventType]
 *     summary: Getting one event type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Event type ID
 *     responses:
 *       200:
 *         description: Event type has been successfully found
 *       404:
 *         description: Unfortunately, event type hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getEventType/:id", eventTypeController.getEventTypeById);

/**
 * @swagger
 * /eventType/deleteEventType/{id}:
 *   delete:
 *     tags: [EventType]
 *     summary: Deleting event type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Event type ID
 *     responses:
 *       200:
 *         description: Event type has been deleted successfully
 *       404:
 *         description: Event type has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteEventType/:id", eventTypeController.deleteEventType);

/**
 * @swagger
 * /eventType/updateEventType/{id}:
 *   put:
 *     tags: [EventType]
 *     summary: Updating event type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Event type ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               parentEventTypeId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Event type has been updated successfully
 *       404:
 *         description: Event type has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateEventType/:id", eventTypeController.updateEventType);

module.exports = router;
