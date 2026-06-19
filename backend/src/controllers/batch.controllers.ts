import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { createbatchSchema, updateBatchSchema } from "../validators/batch.validators";


export const createBatch = async(req: Request, res: Response) => {
    const parsed = createbatchSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    }
    try {
        const { 
                productId,
                batchNumber,
                manufactureDate,
                expiryDate,
                mrp,
                purchasePrice,
                gstPercent,
                stockQty 
              } = parsed.data;

        const existingProduct = await prisma.product.findUnique({
            where: {
                id: productId,
            }
        });
        if(!existingProduct) {
            return res.status(404).json({
                message: "Product not found"
            })
        };
        const existingBatch = await prisma.batch.findFirst({
            where: {
                batchNumber
            }
        })
        if(existingBatch) {
            return res.status(409).json({
                message: "Batch already exists"
            })
        }
        const newBatch = await prisma.batch.create({
            data: {
                productId,
                batchNumber,
                manufactureDate,
                expiryDate,
                mrp,
                purchasePrice,
                gstPercent,
                stockQty 
            }
        })
        return res.status(201).json({
            message: "Batch created successfully!!", 
            newBatch
        })

    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
}

export const getBatches = async(req: Request, res: Response) => {
    try {
        const getAllBatches = await prisma.batch.findMany({
            include: {
                product: true
            }
        })
        return res.status(200).json({
            getAllBatches
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
}

export const getBatchById = async(req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const batchById = await prisma.batch.findUnique({
            where: {
                id: id as string
            },
            include: {
                product: true
            }
        })
    if (!batchById) {
        return res.status(404).json({
                message: "Batch not found"
    });
}
        return res.status(200).json({
            batchById
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
}

export const updateBatch = async(req: Request, res: Response) => {
    const { id } = req.params;
    const parsed = updateBatchSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    }
    try {
        const batchById = await prisma.batch.findUnique({
            where: {
                id: id as string
            }
        })
        if(!batchById) {
            return res.status(404).json({
                message: "Batch not found"
            })
        }
        const updatedBatch = await prisma.batch.update({
            where: {
                id: id as string
            },
            data: parsed.data
        });
        return res.status(200).json({
            message: "Batch updated successfully",
            updatedBatch
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const deleteBatch = async(req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const existingBatch = await prisma.batch.findUnique({
            where: {
                id: id as string
            }
        })
        if(!existingBatch) {
            return res.status(404).json({
                message: "Batch not found"
            })
        }
        await prisma.batch.delete({
            where: {
                id: id as string
            }
        })
        return res.status(200).json({
            message: "Batch deleted successfully"
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};