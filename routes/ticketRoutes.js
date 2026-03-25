const express = require("express");
const router = express.Router();
const ticketController = require("../controllers/ticketController");

/**
 * @swagger
 * tags:
 *   name: Ticket
 *   description: Ticket management
 */

/**
 * @swagger
 * /ticket/search:
 *   get:
 *     tags: [Ticket]
 *     summary: Search ticket by id
 *     description: Searching ticket using id
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (id)
 *     responses:
 *       200:
 *         description: The ticket list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", ticketController.searchTickets);

/**
 * @swagger
 * /ticket/postTicket:
 *   post:
 *     tags: [Ticket]
 *     summary: Creating a new ticket
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               eventId:
 *                 type: integer
 *               seatId:
 *                 type: integer
 *               price:
 *                 type: number
 *               serviceFee:
 *                 type: number
 *               statusId:
 *                 type: integer
 *               ticketType:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Ticket has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postTicket", ticketController.createTicket);

/**
 * @swagger
 * /ticket/getAllTickets:
 *   get:
 *     tags: [Ticket]
 *     summary: Getting list of all tickets
 *     responses:
 *       200:
 *         description: List of all tickets has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllTickets", ticketController.getAllTickets);

/**
 * @swagger
 * /ticket/getTicket/{id}:
 *   get:
 *     tags: [Ticket]
 *     summary: Getting one ticket by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Ticket ID
 *     responses:
 *       200:
 *         description: Ticket has been successfully found
 *       404:
 *         description: Unfortunately, ticket hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getTicket/:id", ticketController.getTicketById);

/**
 * @swagger
 * /ticket/deleteTicket/{id}:
 *   delete:
 *     tags: [Ticket]
 *     summary: Deleting ticket by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Ticket ID
 *     responses:
 *       200:
 *         description: Ticket has been deleted successfully
 *       404:
 *         description: Ticket has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteTicket/:id", ticketController.deleteTicket);

/**
 * @swagger
 * /ticket/updateTicket/{id}:
 *   put:
 *     tags: [Ticket]
 *     summary: Updating ticket by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Ticket ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               eventId:
 *                 type: integer
 *               seatId:
 *                 type: integer
 *               price:
 *                 type: number
 *               serviceFee:
 *                 type: number
 *               statusId:
 *                 type: integer
 *               ticketType:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Ticket has been updated successfully
 *       404:
 *         description: Ticket has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateTicket/:id", ticketController.updateTicket);

module.exports = router;
