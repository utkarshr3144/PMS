import express from "express";
import { authMiddleware } from "../middleware/auth";
import { adminOnly } from "../middleware/role";
import { createGrnItem, deleteGrnItem, getAllGrnItems, getGrnItemById, updateGrnItem } from "../controllers/grnItem.controllers";


const router = express.Router();

router.post("/", authMiddleware, adminOnly, createGrnItem);
router.get("/all-grnItems", getAllGrnItems);
router.get("/:id", authMiddleware, getGrnItemById);
router.put("/:id", authMiddleware, updateGrnItem);
router.delete("/:id", authMiddleware, adminOnly, deleteGrnItem);


export default router;