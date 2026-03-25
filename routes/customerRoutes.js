const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customerController");

/**
 * @swagger
 * tags:
 *   name: Customer
 *   description: Customer management
 */

/**
 * @swagger
 * /customer/search:
 *   get:
 *     tags: [Customer]
 *     summary: Search customer by name or email
 *     description: Searching customer using first name, last name or email
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name or email)
 *     responses:
 *       200:
 *         description: The customer list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", customerController.searchCustomers);

/**
 * @swagger
 * /customer/postCustomer:
 *   post:
 *     tags: [Customer]
 *     summary: Creating a new customer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashedPassword:
 *                 type: string
 *               email:
 *                 type: string
 *               birthDate:
 *                 type: string
 *               gender:
 *                 type: integer
 *               langId:
 *                 type: integer
 *               hashedRefreshToken:
 *                 type: string
 *     responses:
 *       201:
 *         description: Customer has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postCustomer", customerController.createCustomer);

/**
 * @swagger
 * /customer/getAllCustomers:
 *   get:
 *     tags: [Customer]
 *     summary: Getting list of all customers
 *     responses:
 *       200:
 *         description: List of all customers has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllCustomers", customerController.getAllCustomers);

/**
 * @swagger
 * /customer/getCustomer/{id}:
 *   get:
 *     tags: [Customer]
 *     summary: Getting one customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer has been successfully found
 *       404:
 *         description: Unfortunately, customer hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getCustomer/:id", customerController.getCustomerById);

/**
 * @swagger
 * /customer/deleteCustomer/{id}:
 *   delete:
 *     tags: [Customer]
 *     summary: Deleting customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer has been deleted successfully
 *       404:
 *         description: Customer has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteCustomer/:id", customerController.deleteCustomer);

/**
 * @swagger
 * /customer/updateCustomer/{id}:
 *   put:
 *     tags: [Customer]
 *     summary: Updating customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashedPassword:
 *                 type: string
 *               email:
 *                 type: string
 *               birthDate:
 *                 type: string
 *               gender:
 *                 type: integer
 *               langId:
 *                 type: integer
 *               hashedRefreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer has been updated successfully
 *       404:
 *         description: Customer has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateCustomer/:id", customerController.updateCustomer);

module.exports = router;
