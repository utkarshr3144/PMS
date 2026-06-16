import express from "express";
import authRoutes from "../backend/src/routes/auth.routes.ts";

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(3000);