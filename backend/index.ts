import express from "express";
import authRoutes from "../backend/src/routes/auth.routes.ts";
import productRoutes from "../backend/src/routes/product.routes.ts";
import supplierRoutes from "../backend/src/routes/suppliers.routes.ts";
import batchRoutes from "../backend/src/routes/batch.routes.ts";
import grnRoutes from "../backend/src/routes/GRN.routes.ts";
import grnItemRoutes from "../backend/src/routes/grnItem.routes.ts";
import invoiceRoutes from "../backend/src/routes/invoice.routes.ts";
import invoiceItemRoutes from "../backend/src/routes/invoiceItem.routes.ts";
import inventoryRoutes from "../backend/src/routes/inventory.routes.ts";
import dashboardRouter from "../backend/src/routes/dashboard.routes.ts";
import reportRouter from "../backend/src/routes/reports.routes.ts";

import cookieParser from "cookie-parser";


const app = express();

app.use(express.json());
app.use(cookieParser());


app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/supplier", supplierRoutes);
app.use("/api/batch", batchRoutes);
app.use("/api/grn", grnRoutes);
app.use("/api/grnItem", grnItemRoutes);
app.use("/api/invoice", invoiceRoutes);
app.use("/api/invoiceItem", invoiceItemRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/reports", reportRouter);




app.listen(3000)