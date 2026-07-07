import express from "express";
import {
  getItems,
  getItemById,
  addItem,
  updateItem,
  deleteItem,
} from "../controllers/itemController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC
router.get("/", getItems);
router.get("/:id", getItemById);

// PROTECTED (ONLY LOGGED IN USERS)
router.post("/", protect, addItem);
router.put("/:id", protect, updateItem);
router.delete("/:id", protect, deleteItem);

export default router;