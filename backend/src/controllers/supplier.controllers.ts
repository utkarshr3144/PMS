import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { createSuppliersSchema, updateSupplierSchema } from "../validators/supplier.validators";

export const createSupplier = async(req: Request,res: Response) => {
    const parsed = createSuppliersSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Inputs"
        })
    };
    try {
        const { name, gstin, address, contact, creditDays } = parsed.data;
        const existingSupplier = await prisma.supplier.findUnique({
            where: {
                gstin
            }
        })
        if(existingSupplier) {
            return res.status(409).json({
                message: "supplier already present"
            })
        }
        const newSupplier = await prisma.supplier.create({
            data: {
                name,
                gstin,
                address,
                contact,
                creditDays
            }
        });
        return res.status(201).json({
            message: "New supplier created successfully", 
            supplier: newSupplier
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
}

export const getSuppliers = async(req: Request,res: Response) => {

    try {
        const suppliers = await prisma.supplier.findMany();
        return res.status(200).json({
            suppliers
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }   
}

export const getSupplierById = async(req: Request,res: Response) => {
    const { id } = req.params;

    try {
        const supplier = await prisma.supplier.findUnique({
            where: {
                id: id as string
            }
        })
        if(!supplier) {
            return res.status(404).json({
                message: "Supplier not found"
            })
        }
        return res.status(200).json({
            supplier
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
}

export const updateSupplier = async(req: Request,res: Response) => {
    const { id } = req.params;

    const parsed = updateSupplierSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Inputs"
        })
    }
    try {

        const existingSupplier = await prisma.supplier.findUnique({
            where: {
                id: id as string
            }
        })
        if(!existingSupplier) {
            return res.status(404).json({
                message: "supplier not found"
            })
        }
        const updatedSupplier = await prisma.supplier.update({
            where: {
                id: id as string
            },
            data: parsed.data
        });
        return res.status(200).json({
            message: "Supplier updated successfully", 
            updatedSupplier
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
    
}

export const deleteSupplier = async(req: Request,res: Response) => {
    const { id } = req.params;

    try {
        const supplier = await prisma.supplier.findUnique({
            where: {
                id: id as string
            }
        })
        if(!supplier) {
            return res.status(404).json({
                message: "Supplier not found"
            })
        }
        await prisma.supplier.delete({
            where: {
                id: id as string
            }
        })
        return res.status(200).json({
            message: "Supplier deleted successfully"
        })
    } catch (error) {   
        return res.status(500).json({
            message: "Server Error", error
        })
        
    } 
}