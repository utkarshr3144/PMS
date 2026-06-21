import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";
import { invoiceSchema, updateInvoiceSchema } from "../validators/invoice.validators";


export const createInvoice = async(req: Request, res: Response) => {

    const parsed = invoiceSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    };
    try {
        const { storeId, userId, paymentMode, status } = parsed.data;

        const store = await prisma.store.findUnique({
            where: {
                id: storeId
            }
        });
        if(!store) {
            return res.status(404).json({
                message: "store not found"
            })
        };
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        });
        if(!user) {
            return res.status(404).json({
                message: "user not found"
            })
        };

        const invoice = await prisma.invoice.create({
            data: {
                storeId,
                userId,
                paymentMode,
                status,
                totalAmount: 0,
                taxAmount: 0,
                discountAmount: 0
            }
        });
        return res.status(201).json({
            message: "Invoice Created",
            invoice
        }) ;
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const getAllInvoice = async(req: Request, res: Response) => {
    try {
        const allInvoice = await prisma.invoice.findMany({
            include: {
                store: true,
                user: true
            }
        });
        if(!allInvoice) {
            return res.status(404).json({
                message: "Invoices not found"
            })
        };

        return res.status(200).json({
            allInvoice
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }  
};

export const getInvoicesById = async(req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const invoiceById = await prisma.invoice.findUnique({
            where: {
                id: id as string
            },
            include: {
                store: true,
                user: true
            }
        });
        if(!invoiceById) {
            return res.status(404).json({
                message: "Invoice not found"
            })
        };
        return res.status(200).json({
            invoiceById
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const updateInvoice = async(req: Request, res: Response) => {
    const { id }  = req.params;

    const parsed = updateInvoiceSchema.safeParse(req.body)
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid input"
        })
    };
    try {
        const invoice = await prisma.invoice.findUnique({
            where: {
                id: id as string
            }
        });
        if(!invoice) {
            return res.status(404).json({
                message: "Invoice not found"
            })
        };

        const updatedInvoice = await prisma.invoice.update({
            where: {
                id : id as string
            }, 
            data: parsed.data
        });
        return res.status(200).json({
            message: "Invoice updated!!",
            updatedInvoice
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const deleteInvoice = async(req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const invoice = await prisma.invoice.findUnique({
            where: {
                id: id as string
            }
        });
        if(!invoice) {
            return res.status(404).json({
                message: "Invoice not found"
            })
        };
        await prisma.invoice.delete({
            where: {
                id: id as string
            }
        });
        return res.status(200).json({
            message: "Invoice deleted successfully!!"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};