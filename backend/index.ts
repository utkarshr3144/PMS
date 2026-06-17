import express from "express";
import authRoutes from "../backend/src/routes/auth.routes.ts";
import cookieParser from "cookie-parser";


const app = express();

app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(3000)