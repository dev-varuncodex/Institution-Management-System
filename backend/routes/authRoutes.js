import express from "express";
import { registerUser, loginUser, getMe } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import {forgotPassword, resetPassword} from "../controllers/authController.js";

const router = express.Router();

// Register new user
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Get current logged-in user (protected)
router.get("/me", protect, getMe);

//forgot-password
router.post("/forgot-password", forgotPassword)

//reset-password
router.post("/reset-password/:token", resetPassword)

export default router;
