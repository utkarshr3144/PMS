import express from "express";
import { createProduct, getProduct, getProductbyId, updateProduct } from "../controllers/product.controllers";
import { authMiddleware } from "../middleware/auth";    
import { adminOnly } from "../middleware/role";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, createProduct);
router.get("/getProducts", authMiddleware, getProduct);
router.get("/:id", authMiddleware, getProductbyId);
router.put("/:id", authMiddleware, adminOnly, updateProduct);

export default router;

