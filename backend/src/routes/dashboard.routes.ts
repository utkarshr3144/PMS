import express from "express";
import { dashBoard } from "../controllers/dashboard.controllers";

const router = express.Router();

router.get("/", dashBoard);



export default router;