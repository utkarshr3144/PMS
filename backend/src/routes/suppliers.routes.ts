import express from "express";
import { authMiddleware } from "../middleware/auth";
import { adminOnly } from "../middleware/role";
import { createSupplier, deleteSupplier, getSupplierById, getSuppliers, updateSupplier } from "../controllers/supplier.controllers";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, createSupplier);
router.get("/suppliers", authMiddleware, getSuppliers);
router.get("/:id", authMiddleware, getSupplierById);
router.put("/:id", authMiddleware,adminOnly, updateSupplier);
router.delete("/:id", authMiddleware,adminOnly, deleteSupplier);


export default router;