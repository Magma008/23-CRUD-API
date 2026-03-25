const express = require("express");
const router = express.Router();
const customerCardController = require("../controllers/customerCardController");

/**
 * @swagger
 * tags:
 *   name: CustomerCard
 *   description: Customer card management
 */

/**
 * @swagger
 * /customerCard/search:
 *   get:
 *     tags: [CustomerCard]
 *     summary: Search customer card by name
 *     description: Searching customer card using name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name)
 *     responses:
 *       200:
 *         description: The customer card list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", customerCardController.searchCustomerCards);

/**
 * @swagger
 * /customerCard/postCustomerCard:
 *   post:
 *     tags: [CustomerCard]
 *     summary: Creating a new customer card
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customerId:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *               isMain:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Customer card has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postCustomerCard", customerCardController.createCustomerCard);

/**
 * @swagger
 * /customerCard/getAllCustomerCards:
 *   get:
 *     tags: [CustomerCard]
 *     summary: Getting list of all customer cards
 *     responses:
 *       200:
 *         description: List of all customer cards has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllCustomerCards", customerCardController.getAllCustomerCards);

/**
 * @swagger
 * /customerCard/getCustomerCard/{id}:
 *   get:
 *     tags: [CustomerCard]
 *     summary: Getting one customer card by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer card ID
 *     responses:
 *       200:
 *         description: Customer card has been successfully found
 *       404:
 *         description: Unfortunately, customer card hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getCustomerCard/:id", customerCardController.getCustomerCardById);

/**
 * @swagger
 * /customerCard/deleteCustomerCard/{id}:
 *   delete:
 *     tags: [CustomerCard]
 *     summary: Deleting customer card by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer card ID
 *     responses:
 *       200:
 *         description: Customer card has been deleted successfully
 *       404:
 *         description: Customer card has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteCustomerCard/:id", customerCardController.deleteCustomerCard);

/**
 * @swagger
 * /customerCard/updateCustomerCard/{id}:
 *   put:
 *     tags: [CustomerCard]
 *     summary: Updating customer card by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer card ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customerId:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *               isMain:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Customer card has been updated successfully
 *       404:
 *         description: Customer card has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateCustomerCard/:id", customerCardController.updateCustomerCard);

module.exports = router;
