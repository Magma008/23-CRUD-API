const express = require("express");
const router = express.Router();
const seatTypeController = require("../controllers/seatTypeController");

/**
 * @swagger
 * tags:
 *   name: SeatType
 *   description: Seat type management
 */

/**
 * @swagger
 * /seatType/search:
 *   get:
 *     tags: [SeatType]
 *     summary: Search seat type by name
 *     description: Searching seat type using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The seat type list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", seatTypeController.searchSeatTypes);

/**
 * @swagger
 * /seatType/postSeatType:
 *   post:
 *     tags: [SeatType]
 *     summary: Creating a new seat type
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
 *         description: Seat type has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postSeatType", seatTypeController.createSeatType);

/**
 * @swagger
 * /seatType/getAllSeatTypes:
 *   get:
 *     tags: [SeatType]
 *     summary: Getting list of all seat types
 *     responses:
 *       200:
 *         description: List of all seat types has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllSeatTypes", seatTypeController.getAllSeatTypes);

/**
 * @swagger
 * /seatType/getSeatType/{id}:
 *   get:
 *     tags: [SeatType]
 *     summary: Getting one seat type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Seat type ID
 *     responses:
 *       200:
 *         description: Seat type has been successfully found
 *       404:
 *         description: Unfortunately, seat type hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getSeatType/:id", seatTypeController.getSeatTypeById);

/**
 * @swagger
 * /seatType/deleteSeatType/{id}:
 *   delete:
 *     tags: [SeatType]
 *     summary: Deleting seat type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Seat type ID
 *     responses:
 *       200:
 *         description: Seat type has been deleted successfully
 *       404:
 *         description: Seat type has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteSeatType/:id", seatTypeController.deleteSeatType);

/**
 * @swagger
 * /seatType/updateSeatType/{id}:
 *   put:
 *     tags: [SeatType]
 *     summary: Updating seat type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Seat type ID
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
 *         description: Seat type has been updated successfully
 *       404:
 *         description: Seat type has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateSeatType/:id", seatTypeController.updateSeatType);

module.exports = router;
