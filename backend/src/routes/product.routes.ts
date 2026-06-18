import express from "express";
import { createProduct, deleteProduct, getProduct, getProductbyId, updateProduct } from "../controllers/product.controllers";
import { authMiddleware } from "../middleware/auth";    
import { adminOnly } from "../middleware/role";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, createProduct);
router.get("/getProducts", authMiddleware, getProduct);
router.get("/:id", authMiddleware, getProductbyId);
router.put("/:id", authMiddleware, adminOnly, updateProduct);
router.delete("/:id", authMiddleware, adminOnly, deleteProduct);


export default router;

