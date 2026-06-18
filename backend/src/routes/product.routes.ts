import express from "express";
import { createProduct } from "../controllers/product.controllers";
import { authMiddleware } from "../middleware/auth";    
import { adminOnly } from "../middleware/role";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, createProduct);

export default router;

