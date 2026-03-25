const express = require("express");
const router = express.Router();
const paymentMethodController = require("../controllers/paymentMethodController");

/**
 * @swagger
 * tags:
 *   name: PaymentMethod
 *   description: Payment method management
 */

/**
 * @swagger
 * /paymentMethod/search:
 *   get:
 *     tags: [PaymentMethod]
 *     summary: Search payment method by name
 *     description: Searching payment method using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The payment method list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", paymentMethodController.searchPaymentMethods);

/**
 * @swagger
 * /paymentMethod/postPaymentMethod:
 *   post:
 *     tags: [PaymentMethod]
 *     summary: Creating a new payment method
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
 *         description: Payment method has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postPaymentMethod", paymentMethodController.createPaymentMethod);

/**
 * @swagger
 * /paymentMethod/getAllPaymentMethods:
 *   get:
 *     tags: [PaymentMethod]
 *     summary: Getting list of all payment methods
 *     responses:
 *       200:
 *         description: List of all payment methods has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllPaymentMethods", paymentMethodController.getAllPaymentMethods);

/**
 * @swagger
 * /paymentMethod/getPaymentMethod/{id}:
 *   get:
 *     tags: [PaymentMethod]
 *     summary: Getting one payment method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Payment method ID
 *     responses:
 *       200:
 *         description: Payment method has been successfully found
 *       404:
 *         description: Unfortunately, payment method hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getPaymentMethod/:id", paymentMethodController.getPaymentMethodById);

/**
 * @swagger
 * /paymentMethod/deletePaymentMethod/{id}:
 *   delete:
 *     tags: [PaymentMethod]
 *     summary: Deleting payment method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Payment method ID
 *     responses:
 *       200:
 *         description: Payment method has been deleted successfully
 *       404:
 *         description: Payment method has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deletePaymentMethod/:id", paymentMethodController.deletePaymentMethod);

/**
 * @swagger
 * /paymentMethod/updatePaymentMethod/{id}:
 *   put:
 *     tags: [PaymentMethod]
 *     summary: Updating payment method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Payment method ID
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
 *         description: Payment method has been updated successfully
 *       404:
 *         description: Payment method has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updatePaymentMethod/:id", paymentMethodController.updatePaymentMethod);

module.exports = router;
