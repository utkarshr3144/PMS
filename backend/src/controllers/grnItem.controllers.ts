import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { grnItemSchema, updateGrnItemSchema } from "../validators/grnItem.validators";

export const createGrnItem = async(req: Request,res: Response) => {
    const parsed = grnItemSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    }
    try {
        const { grnId, productId, batchId, quantity, purchasePrice } = parsed.data;

        const existingGrn = await prisma.gRN.findUnique({
            where: {
                id: grnId
            }
        });
        if(!existingGrn) {
            return res.status(404).json({
                message: "Grn not found"
            })
        };
        const existingProduct = await prisma.product.findUnique({
            where: {
                id: productId
            }
        });
        if(!existingProduct) {
            return res.status(404).json({
                message: "product not found"
            })
        };
        const existingBatch = await prisma.batch.findUnique({
            where: {
                id: batchId
            }
        });
        if(!existingBatch) {
            return res.status(404).json({
                message: "Batch not found"
            })
        };
        const newGrnItem = await prisma.$transaction(async(tx) => {

            const grnItem = await tx.gRNItem.create({

            data: {
                grnId,
                productId,
                batchId, 
                quantity, 
                purchasePrice
            }
        });

        await tx.batch.update({
            where: {
                id: batchId
            },
            data: {
                stockQty: {
                    increment: quantity
                }
            }
        })
        await tx.gRN.update({
            where: {
                id: grnId,
            },
            data: {
                totalValue: {
                    increment: quantity * purchasePrice
                }
            }
        });
        await tx.supplier.update({
            where: {
                id: existingGrn.supplierId
            }, 
            data: {
                outStandingBalance: {
                    increment: quantity * purchasePrice
                }
            }
        });
            return grnItem;
        })
        
        return res.status(201).json({
            message: "New GRN item created successfully",
            newGrnItem
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const getAllGrnItems = async(req: Request, res: Response) => {
    try {
        const allGrnItems = await prisma.gRNItem.findMany({
            include: {
                grn: true,
                product: true,
                batch: true
            }
        });
    
        return res.status(200).json({
            allGrnItems
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
}

export const getGrnItemById = async(req: Request, res: Response) => {
    const { id } = req.params;
     try {
        const grnItemById = await prisma.gRNItem.findUnique({
            where: {
                id: id as string
            }
        });
        if(!grnItemById) {
            return res.status(404).json({
                message: "Grn Item not found"
            })
        };
        return res.status(200).json({
            grnItemById
        });
     } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
     }
};

export const updateGrnItem = async(req: Request, res: Response) => {
    const { id } = req.params;

    const parsed = updateGrnItemSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    };
    try {
       const existingGrnItem = await prisma.gRNItem.findUnique({
        where: {
            id: id as string
        }
       });
       if(!existingGrnItem) {
        return res.status(404).json({
            message: "Grn item not found"
        })
       };
       
       const updatedGrnItem = await prisma.gRNItem.update({
        where: {
            id: id as string
        },
        data: parsed.data
       });
       return res.status(200).json({
        message: "Grn Item updated successfully",
        updatedGrnItem
       });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const deleteGrnItem = async(req: Request, res: Response) => {
    const { id } = req.params;
    
    try {
        const existingGrnItem = await prisma.gRNItem.findUnique({
            where: {
                id: id as string
            }
        });
        if(!existingGrnItem) {
            return res.status(404).json({
                message: "Grn item not found"
            })
        };
        await prisma.gRNItem.delete({
            where: {
                id: id as string
            }
        });
        return res.status(200).json({
            message: "Grn Item deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};
