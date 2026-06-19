import express from "express";
import { authMiddleware } from "../middleware/auth.ts";
import { createBatch, deleteBatch, getBatchById, getBatches, updateBatch } from "../controllers/batch.controllers.ts";

const router = express.Router();

router.post("/", authMiddleware, createBatch);
router.get("/getBatches", getBatches);
router.get("/:id", getBatchById);
router.put("/:id", updateBatch);
router.delete("/:id", deleteBatch);

export default router;
