import express from "express";

import {
  getUsers,
  addUser,
  loginUser,
  addProductToUser,
  getUserProducts,
  updateProfile,
  deleteUser,
  changePassword,
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC
router.get("/", getUsers);
router.post("/register", addUser);
router.post("/login", loginUser);

// PROTECTED ROUTES
router.post("/:userId/add-product/:productId", protect, addProductToUser);
router.get("/:userId/products", protect, getUserProducts);
// ADVANCED USER FEATURES
router.put("/:userId/update", updateProfile);

router.delete("/:userId/delete", deleteUser);

router.put("/:userId/change-password", changePassword);

export default router;