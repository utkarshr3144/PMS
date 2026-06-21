import express from "express";
import { authMiddleware } from "../middleware/auth";
import { adminOnly } from "../middleware/role";
import { createInvoice, deleteInvoice, getAllInvoice, getInvoicesById, updateInvoice } from "../controllers/invoice.controllers";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, createInvoice);
router.get("/invoices", getAllInvoice);
router.get("/:id", getInvoicesById);
router.put("/:id",authMiddleware, adminOnly, updateInvoice);
router.post("/:id",authMiddleware, adminOnly, deleteInvoice);

export default router;