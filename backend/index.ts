import express from "express";
import authRoutes from "../backend/src/routes/auth.routes.ts";
import productRoutes from "../backend/src/routes/product.routes.ts";
import supplierRoutes from "../backend/src/routes/suppliers.routes.ts";
import cookieParser from "cookie-parser";


const app = express();

app.use(express.json());
app.use(cookieParser());


app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/supplier", supplierRoutes);



app.listen(3000)