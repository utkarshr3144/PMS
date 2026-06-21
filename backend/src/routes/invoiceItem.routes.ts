import express from "express";
import { authMiddleware } from "../middleware/auth";
import { adminOnly } from "../middleware/role";
import { createInvoiceItem, deleteInvoiceItem, getAllInvoiceItem, getInvoiceItemById, updateInvoiceItem } from "../controllers/invoiceItem.controllers";


const router = express.Router();

router.post("/", authMiddleware, adminOnly, createInvoiceItem);
router.get("/all", getAllInvoiceItem);
router.get("/:id",authMiddleware, getInvoiceItemById);
router.put("/:id",authMiddleware, updateInvoiceItem);
router.delete("/:id",authMiddleware, deleteInvoiceItem);



export default router;