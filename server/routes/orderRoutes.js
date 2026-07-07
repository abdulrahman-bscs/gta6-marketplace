import express from "express";

import {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE ORDER (PROTECTED)
router.post("/", protect, createOrder);

// GET USER ORDERS (PROTECTED)
router.get("/user/:userId", protect, getUserOrders);

// GET ALL ORDERS (OPTIONAL ADMIN - PROTECTED)
router.get("/", protect, getAllOrders);

// UPDATE ORDER STATUS (PROTECTED)
router.put("/:id", protect, updateOrderStatus);

// DELETE ORDER (PROTECTED)
router.delete("/:id", protect, deleteOrder);

export default router;