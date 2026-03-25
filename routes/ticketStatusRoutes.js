const express = require("express");
const router = express.Router();
const ticketStatusController = require("../controllers/ticketStatusController");

/**
 * @swagger
 * tags:
 *   name: TicketStatus
 *   description: Ticket status management
 */

/**
 * @swagger
 * /ticketStatus/search:
 *   get:
 *     tags: [TicketStatus]
 *     summary: Search ticket status by name
 *     description: Searching ticket status using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The ticket status list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", ticketStatusController.searchTicketStatuses);

/**
 * @swagger
 * /ticketStatus/postTicketStatus:
 *   post:
 *     tags: [TicketStatus]
 *     summary: Creating a new ticket status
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
 *         description: Ticket status has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postTicketStatus", ticketStatusController.createTicketStatus);

/**
 * @swagger
 * /ticketStatus/getAllTicketStatuses:
 *   get:
 *     tags: [TicketStatus]
 *     summary: Getting list of all ticket statuses
 *     responses:
 *       200:
 *         description: List of all ticket statuses has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllTicketStatuses", ticketStatusController.getAllTicketStatuses);

/**
 * @swagger
 * /ticketStatus/getTicketStatus/{id}:
 *   get:
 *     tags: [TicketStatus]
 *     summary: Getting one ticket status by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Ticket status ID
 *     responses:
 *       200:
 *         description: Ticket status has been successfully found
 *       404:
 *         description: Unfortunately, ticket status hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getTicketStatus/:id", ticketStatusController.getTicketStatusById);

/**
 * @swagger
 * /ticketStatus/deleteTicketStatus/{id}:
 *   delete:
 *     tags: [TicketStatus]
 *     summary: Deleting ticket status by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Ticket status ID
 *     responses:
 *       200:
 *         description: Ticket status has been deleted successfully
 *       404:
 *         description: Ticket status has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteTicketStatus/:id", ticketStatusController.deleteTicketStatus);

/**
 * @swagger
 * /ticketStatus/updateTicketStatus/{id}:
 *   put:
 *     tags: [TicketStatus]
 *     summary: Updating ticket status by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Ticket status ID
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
 *         description: Ticket status has been updated successfully
 *       404:
 *         description: Ticket status has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateTicketStatus/:id", ticketStatusController.updateTicketStatus);

module.exports = router;
