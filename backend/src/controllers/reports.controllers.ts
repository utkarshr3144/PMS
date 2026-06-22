import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";

export const getReport = async(req: Request, res: Response) => {
    try {
        const report = await prisma.invoice.findMany({
            include: {
                items: true,
                user: true,
                store: true
            }
        });
        return res.status(200).json({
            report
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const getReportPurchases = async(req: Request, res: Response) => {
    try {
        const reportPurchases = await prisma.gRN.findMany({
            include: {
                supplier: true,
                items: true
            }
        });
        return res.status(200).json({
            reportPurchases
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};