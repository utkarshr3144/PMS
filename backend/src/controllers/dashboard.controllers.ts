import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";

export const dashBoard = async(req: Request, res: Response) => {
    try {

        const totalProducts = await prisma.product.count();
        const totalSuppliers = await prisma.supplier.count();
        const totalInvoices = await prisma.invoice.count();
        const lowStockCount = await prisma.batch.count({
            where: {
                stockQty: {
                    lte: 20
                }
            }
        });

        const batches = await prisma.batch.findMany();
        const totalStockValue = batches.reduce(
            (sum, batch) => 
                sum + batch.stockQty * batch.purchasePrice,  0
        );

        return res.status(200).json({
            totalProducts,
            totalSuppliers,
            totalInvoices,
            lowStockCount,
            totalStockValue
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};