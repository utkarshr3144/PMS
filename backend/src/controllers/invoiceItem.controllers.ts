import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";
import { invoiceItemSchema, updateInvoiceItemSchema } from "../validators/invoiceItem.validators";

export const createInvoiceItem = async(req: Request, res: Response) => {
    
    const parsed = invoiceItemSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    };

    try {
        const { invoiceId, productId, batchId, quantity, price, tax, lineTotal } = parsed.data;
        
        const invoice = await prisma.invoice.findUnique({
            where: {
                id: invoiceId
            }
        });
        if(!invoice) {
            return res.status(404).json({
                message: "Invoice not found"
            })
        };

        const product = await prisma.product.findUnique({
            where: {
                id: productId
            }
        });
        if(!product) {
            return res.status(404).json({
                message: "product not found"
            })
        };

        const batch = await prisma.batch.findUnique({
            where: {
                id: batchId
            }
        });
        if(!batch) {
            return res.status(404).json({
                message: "Batch not found"
            })
        };
        if(batch.stockQty < quantity) {
            return res.status(400).json({
            message: "Insufficient stock"
        });
        }

       const result = await prisma.$transaction(async(tx) => {
            
         const invoiceItem = await tx.invoiceItem.create({
            data: {
                invoiceId, 
                productId, 
                batchId, 
                quantity, 
                price, 
                tax, 
                lineTotal
            }
         });
         await tx.batch.update({
            where: {
                id: batchId
            },
            data: {
                stockQty: {
                    decrement: quantity
                }
            }
         });

         await tx.invoice.update({
            where: {
                id: invoiceId
            },
            data: {
                totalAmount: {
                    increment: lineTotal
                },
                taxAmount: {
                    increment: tax
                }
            }
         });
         return invoiceItem;
       });
    return res.status(201).json({
        message: "Invoice Item created successfully",
        result
    });

        
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const getAllInvoiceItem = async(req: Request, res: Response) => {
    

    try {
        const getInvoiceItem = await prisma.invoiceItem.findMany({
            include: {
                invoice: true,
                product: true,
                batch: true
            }
        });
        return res.status(200).json({
            getInvoiceItem
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const getInvoiceItemById = async(req: Request, res: Response) => {
    const { id } = req.params;

    try {
         const InvoiceItemById = await prisma.invoiceItem.findUnique({
            where: {
                id: id as string
            },
            include: {
                invoice: true,
                product: true,
                batch: true
            }
         });
         if(!InvoiceItemById) {
            return res.status(404).json({
                message: "Invoice Item not found"
            })
         };
         return res.status(200).json({
            InvoiceItemById
         })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const updateInvoiceItem = async(req: Request, res: Response) => {
    const { id } = req.params;
    const parsed = updateInvoiceItemSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    };
    try {
        const invoiceItem = await prisma.invoiceItem.findUnique({
            where: {
                id: id as string
            }
        });
        if(!invoiceItem) {
            return res.status(404).json({
                message: "Invoice Item not found"
            })
        };

        const updatedInvoiceItem = await prisma.invoiceItem.update({
            where: {
                id: id as string
            },
            data: parsed.data
        });
        return res.status(200).json({
            message: "InvoiceItem updated successfully",
            updatedInvoiceItem
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error", error
        })
    }
};

export const deleteInvoiceItem = async(req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const invoiceItem = await prisma.invoiceItem.findUnique({
            where: {
                id: id as string
            }
        });
        if(!invoiceItem) {
            return res.status(404).json({
                message: "Invoive Item not found"
            })
        };

        await prisma.invoiceItem.delete({
            where: {
                id: id as string
            }
        });
        return res.status(200).json({
            message: "Invoice Item deleted successfully"
        }); 
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};