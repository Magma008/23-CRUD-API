const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Cart management
 */

/**
 * @swagger
 * /cart/search:
 *   get:
 *     tags: [Cart]
 *     summary: Search cart by id
 *     description: Searching cart using id
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (id)
 *     responses:
 *       200:
 *         description: The cart list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", cartController.searchCarts);

/**
 * @swagger
 * /cart/postCart:
 *   post:
 *     tags: [Cart]
 *     summary: Creating a new cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customerId:
 *                 type: integer
 *               finishedAt:
 *                 type: string
 *               statusId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Cart has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postCart", cartController.createCart);

/**
 * @swagger
 * /cart/getAllCarts:
 *   get:
 *     tags: [Cart]
 *     summary: Getting list of all carts
 *     responses:
 *       200:
 *         description: List of all carts has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllCarts", cartController.getAllCarts);

/**
 * @swagger
 * /cart/getCart/{id}:
 *   get:
 *     tags: [Cart]
 *     summary: Getting one cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Cart ID
 *     responses:
 *       200:
 *         description: Cart has been successfully found
 *       404:
 *         description: Unfortunately, cart hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getCart/:id", cartController.getCartById);

/**
 * @swagger
 * /cart/deleteCart/{id}:
 *   delete:
 *     tags: [Cart]
 *     summary: Deleting cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Cart ID
 *     responses:
 *       200:
 *         description: Cart has been deleted successfully
 *       404:
 *         description: Cart has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteCart/:id", cartController.deleteCart);

/**
 * @swagger
 * /cart/updateCart/{id}:
 *   put:
 *     tags: [Cart]
 *     summary: Updating cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Cart ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customerId:
 *                 type: integer
 *               finishedAt:
 *                 type: string
 *               statusId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Cart has been updated successfully
 *       404:
 *         description: Cart has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateCart/:id", cartController.updateCart);

module.exports = router;
