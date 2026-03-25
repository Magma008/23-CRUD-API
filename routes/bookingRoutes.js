const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

/**
 * @swagger
 * tags:
 *   name: Booking
 *   description: Booking management
 */

/**
 * @swagger
 * /booking/search:
 *   get:
 *     tags: [Booking]
 *     summary: Search booking by id
 *     description: Searching booking using id
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (id)
 *     responses:
 *       200:
 *         description: The booking list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", bookingController.searchBookings);

/**
 * @swagger
 * /booking/postBooking:
 *   post:
 *     tags: [Booking]
 *     summary: Creating a new booking
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cartId:
 *                 type: integer
 *               finishedAt:
 *                 type: string
 *               paymentMethodId:
 *                 type: integer
 *               deliveryMethodId:
 *                 type: integer
 *               discountCouponId:
 *                 type: integer
 *               statusId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Booking has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postBooking", bookingController.createBooking);

/**
 * @swagger
 * /booking/getAllBookings:
 *   get:
 *     tags: [Booking]
 *     summary: Getting list of all bookings
 *     responses:
 *       200:
 *         description: List of all bookings has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllBookings", bookingController.getAllBookings);

/**
 * @swagger
 * /booking/getBooking/{id}:
 *   get:
 *     tags: [Booking]
 *     summary: Getting one booking by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking has been successfully found
 *       404:
 *         description: Unfortunately, booking hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getBooking/:id", bookingController.getBookingById);

/**
 * @swagger
 * /booking/deleteBooking/{id}:
 *   delete:
 *     tags: [Booking]
 *     summary: Deleting booking by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking has been deleted successfully
 *       404:
 *         description: Booking has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteBooking/:id", bookingController.deleteBooking);

/**
 * @swagger
 * /booking/updateBooking/{id}:
 *   put:
 *     tags: [Booking]
 *     summary: Updating booking by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Booking ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cartId:
 *                 type: integer
 *               finishedAt:
 *                 type: string
 *               paymentMethodId:
 *                 type: integer
 *               deliveryMethodId:
 *                 type: integer
 *               discountCouponId:
 *                 type: integer
 *               statusId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Booking has been updated successfully
 *       404:
 *         description: Booking has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateBooking/:id", bookingController.updateBooking);

module.exports = router;
