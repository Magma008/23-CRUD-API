const express = require("express");
const router = express.Router();
const deliveryMethodController = require("../controllers/deliveryMethodController");

/**
 * @swagger
 * tags:
 *   name: DeliveryMethod
 *   description: Delivery method management
 */

/**
 * @swagger
 * /deliveryMethod/search:
 *   get:
 *     tags: [DeliveryMethod]
 *     summary: Search delivery method by name
 *     description: Searching delivery method using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The delivery method list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", deliveryMethodController.searchDeliveryMethods);

/**
 * @swagger
 * /deliveryMethod/postDeliveryMethod:
 *   post:
 *     tags: [DeliveryMethod]
 *     summary: Creating a new delivery method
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
 *         description: Delivery method has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postDeliveryMethod", deliveryMethodController.createDeliveryMethod);

/**
 * @swagger
 * /deliveryMethod/getAllDeliveryMethods:
 *   get:
 *     tags: [DeliveryMethod]
 *     summary: Getting list of all delivery methods
 *     responses:
 *       200:
 *         description: List of all delivery methods has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllDeliveryMethods", deliveryMethodController.getAllDeliveryMethods);

/**
 * @swagger
 * /deliveryMethod/getDeliveryMethod/{id}:
 *   get:
 *     tags: [DeliveryMethod]
 *     summary: Getting one delivery method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Delivery method ID
 *     responses:
 *       200:
 *         description: Delivery method has been successfully found
 *       404:
 *         description: Unfortunately, delivery method hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getDeliveryMethod/:id", deliveryMethodController.getDeliveryMethodById);

/**
 * @swagger
 * /deliveryMethod/deleteDeliveryMethod/{id}:
 *   delete:
 *     tags: [DeliveryMethod]
 *     summary: Deleting delivery method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Delivery method ID
 *     responses:
 *       200:
 *         description: Delivery method has been deleted successfully
 *       404:
 *         description: Delivery method has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteDeliveryMethod/:id", deliveryMethodController.deleteDeliveryMethod);

/**
 * @swagger
 * /deliveryMethod/updateDeliveryMethod/{id}:
 *   put:
 *     tags: [DeliveryMethod]
 *     summary: Updating delivery method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Delivery method ID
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
 *         description: Delivery method has been updated successfully
 *       404:
 *         description: Delivery method has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateDeliveryMethod/:id", deliveryMethodController.updateDeliveryMethod);

module.exports = router;
