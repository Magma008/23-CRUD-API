const express = require("express");
const router = express.Router();
const cartItemController = require("../controllers/cartItemController");

/**
 * @swagger
 * tags:
 *   name: CartItem
 *   description: Cart item management
 */

/**
 * @swagger
 * /cartItem/search:
 *   get:
 *     tags: [CartItem]
 *     summary: Search cart item by id
 *     description: Searching cart item using id
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search word (id)
 *     responses:
 *       200:
 *         description: The cart item list has been successfully retrived
 *       400:
 *         description: There is no search word or another issue
 *       500:
 *         description: Internal Server Error
 */
router.get("/search", cartItemController.searchCartItems);

/**
 * @swagger
 * /cartItem/postCartItem:
 *   post:
 *     tags: [CartItem]
 *     summary: Creating a new cart item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticketId:
 *                 type: integer
 *               cartId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Cart item has been successfully created
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/postCartItem", cartItemController.createCartItem);

/**
 * @swagger
 * /cartItem/getAllCartItems:
 *   get:
 *     tags: [CartItem]
 *     summary: Getting list of all cart items
 *     responses:
 *       200:
 *         description: List of all cart items has been successfully retrived
 *       500:
 *         description: Internal Server Error
 */
router.get("/getAllCartItems", cartItemController.getAllCartItems);

/**
 * @swagger
 * /cartItem/getCartItem/{id}:
 *   get:
 *     tags: [CartItem]
 *     summary: Getting one cart item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Cart item ID
 *     responses:
 *       200:
 *         description: Cart item has been successfully found
 *       404:
 *         description: Unfortunately, cart item hasn't been found!
 *       500:
 *         description: Internal Server Error
 */
router.get("/getCartItem/:id", cartItemController.getCartItemById);

/**
 * @swagger
 * /cartItem/deleteCartItem/{id}:
 *   delete:
 *     tags: [CartItem]
 *     summary: Deleting cart item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Cart item ID
 *     responses:
 *       200:
 *         description: Cart item has been deleted successfully
 *       404:
 *         description: Cart item has not been found!
 *       500:
 *         description: Internal Server Error
 */
router.delete("/deleteCartItem/:id", cartItemController.deleteCartItem);

/**
 * @swagger
 * /cartItem/updateCartItem/{id}:
 *   put:
 *     tags: [CartItem]
 *     summary: Updating cart item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Cart item ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticketId:
 *                 type: integer
 *               cartId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Cart item has been updated successfully
 *       404:
 *         description: Cart item has not been found!
 *       500:
 *         description: Internal Server Error
*/
router.put("/updateCartItem/:id", cartItemController.updateCartItem);

module.exports = router;
