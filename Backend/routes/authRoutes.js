import express from "express";
import { registerUser, loginUser, getAllUsers, getMe } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js"; // for JWT verification

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// protected routes
router.get("/users", getAllUsers);   // you can add role-based check for admin
router.get("/me", authMiddleware, getMe);

export default router;
