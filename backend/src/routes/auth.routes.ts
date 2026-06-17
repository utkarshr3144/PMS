import express from "express";
import { login, logout, me, signup } from "../controllers/auth.controllers";
import { prisma } from "../lib/prisma.ts"
import { authMiddleware } from "../middleware/auth.ts";


const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", authMiddleware, me);
router.post("/logout", logout);
router.



export default router;