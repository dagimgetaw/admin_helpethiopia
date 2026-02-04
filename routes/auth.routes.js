import { Router } from "express";
import {
  Login,
  VerifyToken,
  Logout,
  Dashboard,
} from "../controller/auth.controller.js";
import { AuthToken } from "../middleware/auth.middleware.js";

const router = Router();

// Public routes
router.post("/auth/login", Login);
router.get("/auth/verify", AuthToken, VerifyToken);
router.post("/auth/logout", AuthToken, Logout);
router.get("/dashboard", AuthToken, Dashboard);

export default router;
