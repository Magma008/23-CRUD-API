const express = require("express");
const router = express.Router();
const seatController = require("../controllers/seatController");

/**
 * @swagger
 * tags:
 *   name: Seat
 *   description: Seat management
 */

/**
 * @swagger
 * /seat/search:
 *   get:
 *     tags: [Seat]
 *     summary: Search seat by sector
 *     description: Searching seat using sector
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (sector)
 *     responses:
 *       200:
 *         description: The seat list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", seatController.searchSeats);

/**
 * @swagger
 * /seat/postSeat:
 *   post:
 *     tags: [Seat]
 *     summary: Creating a new seat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: string
 *               rowNumber:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venueId:
 *                 type: integer
 *               seatTypeId:
 *                 type: integer
 *               locationInSchema:
 *                 type: string
 *     responses:
 *       201:
 *         description: Seat has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postSeat", seatController.createSeat);

/**
 * @swagger
 * /seat/getAllSeats:
 *   get:
 *     tags: [Seat]
 *     summary: Getting list of all seats
 *     responses:
 *       200:
 *         description: List of all seats has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllSeats", seatController.getAllSeats);

/**
 * @swagger
 * /seat/getSeat/{id}:
 *   get:
 *     tags: [Seat]
 *     summary: Getting one seat by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Seat ID
 *     responses:
 *       200:
 *         description: Seat has been successfully found
 *       404:
 *         description: Unfortunately, seat hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getSeat/:id", seatController.getSeatById);

/**
 * @swagger
 * /seat/deleteSeat/{id}:
 *   delete:
 *     tags: [Seat]
 *     summary: Deleting seat by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Seat ID
 *     responses:
 *       200:
 *         description: Seat has been deleted successfully
 *       404:
 *         description: Seat has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteSeat/:id", seatController.deleteSeat);

/**
 * @swagger
 * /seat/updateSeat/{id}:
 *   put:
 *     tags: [Seat]
 *     summary: Updating seat by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Seat ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: string
 *               rowNumber:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venueId:
 *                 type: integer
 *               seatTypeId:
 *                 type: integer
 *               locationInSchema:
 *                 type: string
 *     responses:
 *       200:
 *         description: Seat has been updated successfully
 *       404:
 *         description: Seat has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateSeat/:id", seatController.updateSeat);

module.exports = router;
