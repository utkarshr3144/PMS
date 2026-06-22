import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";

export const getInventory = async(req: Request, res: Response) => {
    try {

        const inventory = await prisma.batch.findMany({
            include: {
                product: true
            }
        });

        return res.status(200).json({
            inventory
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const lowStockInventory = async(req: Request, res: Response) => {
    try {
        const lowStock = await prisma.batch.findMany({
            where: {
                stockQty: {
                    lt: 200
                }
            },
            include: {
                product: true
            }
        });
        return res.status(200).json({
            lowStock
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const outOfStockInventory = async(req: Request, res: Response) => {
    try {
        const outOfStock = await prisma.batch.findMany({
            where: {
                stockQty: 0
            },
            include: {
                product: true
            }
        });
        return res.status(200).json({
            outOfStock
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const nearExpiryInventory = async(req: Request, res: Response) => {
    try {
        const today = new Date();

        const ninetyDaysLater = new Date();
        ninetyDaysLater.setDate(today.getDate() + 90);

        const nearExpiry = await prisma.batch.findMany({
            where: {
                expiryDate: {
                    gte: today,
                    lte: ninetyDaysLater
                }
            },
            include: {
                product: true
            }
        });
        return res.status(200).json({
            nearExpiry
        });
        
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};