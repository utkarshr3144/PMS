import express from "express";
import { authMiddleware } from "../middleware/auth";
import { getReport, getReportPurchases } from "../controllers/reports.controllers";

const router = express.Router();

router.get("/", authMiddleware, getReport);
router.get("/purchases", authMiddleware, getReportPurchases);


export default router;