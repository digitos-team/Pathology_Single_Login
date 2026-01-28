import express from "express";
import {
    registerUserController,
    updateUserController,
    getLabDetailsController,
    createOrupdateLabDetailsController,
    loginController
} from "../controllers/user.controller.js";
import { authMiddleware, optionalAuthMiddleware } from "../middleware/user.middleware.js";


const router = express.Router();


router.post("/login", loginController);

// Unified Register Endpoint (Handles Public Admin & Protected creation)
router.post("/register", optionalAuthMiddleware, registerUserController);



// Protected routes
router.get("/lab-details", authMiddleware, getLabDetailsController);
router.put("/lab-details", authMiddleware, createOrupdateLabDetailsController);

// Profile updates
router.put("/update-profile", authMiddleware, updateUserController);



// Logout route
router.post("/logout", authMiddleware, (req, res) => {
    res.clearCookie("accessToken");
    res.json({
        success: true,
        message: "Logged out successfully"
    });
});

export default router;
