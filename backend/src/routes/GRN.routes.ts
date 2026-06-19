import express from "express";
import { authMiddleware } from "../middleware/auth";
import { createGrn, deleteGrn, getAllGrn, getGrnById, updateGrn } from "../controllers/GRN.controllers";


const router = express.Router();

router.post("/", authMiddleware, createGrn);
router.get("/getGrns", getAllGrn);
router.get("/:id", getGrnById);
router.put("/:id", authMiddleware, updateGrn);
router.delete("/:id", authMiddleware, deleteGrn);

export default router;