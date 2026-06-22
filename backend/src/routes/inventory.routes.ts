import express from "express";
import { authMiddleware } from "../middleware/auth.ts";
import { adminOnly } from "../middleware/role.ts";
import { getInventory, lowStockInventory, nearExpiryInventory, outOfStockInventory } from "../controllers/inventory.controllers";

const router = express.Router();

router.get("/", authMiddleware, adminOnly, getInventory);
router.get("/low-stock", authMiddleware, adminOnly,lowStockInventory);
router.get("/out-of-stock", authMiddleware, adminOnly,outOfStockInventory);
router.get("/near-expiry", authMiddleware, adminOnly,nearExpiryInventory);


export default router;