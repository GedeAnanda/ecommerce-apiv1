import express from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
} from "../controllers/cart.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  addToCartSchema,
  updateCartSchema,
} from "../validations/cart.validation.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Cart endpoints
 */

/**
 * @swagger
 * /api/cart:
 *   get:
 *     summary: Lihat isi cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get("/", authenticate, getCart);

/**
 * @swagger
 * /api/cart:
 *   post:
 *     summary: Tambah produk ke cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - quantity
 *             properties:
 *               productId:
 *                 type: string
 *                 example: clx123abc
 *               quantity:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Added to cart
 *       400:
 *         description: Insufficient stock / Product not found
 *       401:
 *         description: Unauthorized
 */
router.post("/", authenticate, validate(addToCartSchema), addToCart);

/**
 * @swagger
 * /api/cart/{id}:
 *   put:
 *     summary: Update quantity item di cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: clx123abc
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - quantity
 *             properties:
 *               quantity:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: Cart item updated
 *       401:
 *         description: Unauthorized
 */
router.put("/:id", authenticate, validate(updateCartSchema), updateCartItem);

/**
 * @swagger
 * /api/cart/{id}:
 *   delete:
 *     summary: Hapus item dari cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: clx123abc
 *     responses:
 *       200:
 *         description: Cart item removed
 *       401:
 *         description: Unauthorized
 */
router.delete("/:id", authenticate, removeCartItem);

export default router;
