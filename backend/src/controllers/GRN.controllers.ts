import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { grnSchema, updateGrnSchema } from "../validators/GRN.validators";

export const createGrn = async(req: Request, res: Response) => {
    const parsed = grnSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    }
    try {
        const { supplierId, grnDate, totalValue } = parsed.data;

        const existingSupplier = await prisma.supplier.findUnique({
            where: {
                id: supplierId
            }
        }) 
        if(!existingSupplier) {
            return res.status(404).json({
                message: "Supplier not found!!"
            })
        }
        const newGrn = await prisma.gRN.create({
            data: {
                supplierId,
                grnDate,
                totalValue
            }
        });
        return res.status(201).json({
            message: "New GRN created!!",
            newGrn
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const getAllGrn = async(req: Request, res: Response) => {
    try {
        const grns = await prisma.gRN.findMany({
            include: {
                supplier: true
            }
        });
        return res.status(200).json({
            grns
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const getGrnById = async(req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const grnById = await prisma.gRN.findUnique({
            where: {
                id: id as string
            },
            include: {
                supplier: true
            }
        })
        return res.status(200).json({
            grnById
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const updateGrn = async(req: Request, res: Response) => {
    const { id } = req.params;

    const parsed = updateGrnSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    }
    try {
        const existingGrn = await prisma.gRN.findUnique({
            where: {
                id: id as string
            }
        });
        if(!existingGrn) {
            return res.status(404).json({
                message: "Grn not found"
            })
        };
        
       const updatedGrn = await prisma.gRN.update({
            where: {
                id: id as string
            },
            data: parsed.data
       });
       return res.status(200).json({
        message: "Grn updated successfully",
        updatedGrn
       })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
};

export const deleteGrn = async(req: Request, res: Response) => {
    const { id }  = req.params;

    try {
        const grn = await prisma.gRN.findUnique({
            where: {
                id: id as string
            }
        });
        if(!grn) {
            return res.status(404).json({
                message: "Grn not found"
            })
        };

        await prisma.gRN.delete({
            where: {
                id: id as string
            }
        });
        return res.status(200).json({
            message: "Grn deleted successfully!!"
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
}
