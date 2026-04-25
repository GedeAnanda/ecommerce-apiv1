import express from "express";
import {
  createCategory,
  getCategories,
} from "../controllers/category.controller.js";
import {
  authenticate,
  authorizeAdmin,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Category
 *   description: Category endpoints
 */

/**
 * @swagger
 * /api/categories:
 *   post:
 *     summary: Buat kategori baru (Admin only)
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Elektronik
 *     responses:
 *       201:
 *         description: Category created
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin only
 */
router.post("/", authenticate, authorizeAdmin, createCategory);

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Ambil semua kategori
 *     tags: [Category]
 *     security: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", authenticate, getCategories);

export default router;
