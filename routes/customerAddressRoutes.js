const express = require("express");
const router = express.Router();
const customerAddressController = require("../controllers/customerAddressController");

/**
 * @swagger
 * tags:
 *   name: CustomerAddress
 *   description: Customer address management
 */

/**
 * @swagger
 * /customerAddress/search:
 *   get:
 *     tags: [CustomerAddress]
 *     summary: Search customer address by name or street
 *     description: Searching customer address using name or street
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (name or street)
 *     responses:
 *       200:
 *         description: The customer address list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", customerAddressController.searchCustomerAddresses);

/**
 * @swagger
 * /customerAddress/postCustomerAddress:
 *   post:
 *     tags: [CustomerAddress]
 *     summary: Creating a new customer address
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
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: integer
 *               location:
 *                 type: string
 *               postIndex:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       201:
 *         description: Customer address has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postCustomerAddress", customerAddressController.createCustomerAddress);

/**
 * @swagger
 * /customerAddress/getAllCustomerAddresses:
 *   get:
 *     tags: [CustomerAddress]
 *     summary: Getting list of all customer addresses
 *     responses:
 *       200:
 *         description: List of all customer addresses has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllCustomerAddresses", customerAddressController.getAllCustomerAddresses);

/**
 * @swagger
 * /customerAddress/getCustomerAddress/{id}:
 *   get:
 *     tags: [CustomerAddress]
 *     summary: Getting one customer address by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer address ID
 *     responses:
 *       200:
 *         description: Customer address has been successfully found
 *       404:
 *         description: Unfortunately, customer address hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getCustomerAddress/:id", customerAddressController.getCustomerAddressById);

/**
 * @swagger
 * /customerAddress/deleteCustomerAddress/{id}:
 *   delete:
 *     tags: [CustomerAddress]
 *     summary: Deleting customer address by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer address ID
 *     responses:
 *       200:
 *         description: Customer address has been deleted successfully
 *       404:
 *         description: Customer address has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteCustomerAddress/:id", customerAddressController.deleteCustomerAddress);

/**
 * @swagger
 * /customerAddress/updateCustomerAddress/{id}:
 *   put:
 *     tags: [CustomerAddress]
 *     summary: Updating customer address by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer address ID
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
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: integer
 *               location:
 *                 type: string
 *               postIndex:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer address has been updated successfully
 *       404:
 *         description: Customer address has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateCustomerAddress/:id", customerAddressController.updateCustomerAddress);

module.exports = router;
