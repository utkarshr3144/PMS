import type { Request, Response } from "express"
import { productSchema, updateProductSchema } from "../validators/products.validators";
import { prisma } from "../lib/prisma.ts";



export const createProduct = async(req: Request, res: Response) => {
    const parsed = productSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            error: parsed.error.issues
        });
    }
    try {
        const { productName, brandName, saltComposition, hsnCode, requiresPresc, category } = parsed.data;
        const existingProduct = await prisma.product.findUnique({
            where: {
                productName
            }
        })
        if(existingProduct) {
           return res.status(409).json({
            message: "Product already exists"
           }) 
        }
        const newProduct = await prisma.product.create({
            data: {
                productName,
                brandName,
                saltComposition,
                hsnCode,
                requiresPresc,
                category
            }
        });
        return res.status(201).json({
            message: "New product created", 
            product: newProduct
        })

    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    };
} 

export const getProduct = async(req: Request, res: Response) => {
    
    try {
        const products = await prisma.product.findMany();

        return res.status(200).json({
            products
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }   
}

export const getProductbyId = async(req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const existingProduct = await prisma.product.findUnique({
            where: {
                id: id as string
            }
        })
        if(!existingProduct) {
            return res.status(404).json({
                message: "Product not found"
            })
        }
        return res.status(200).json({
            existingProduct
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server error", error
        })
    }



}

export const updateProduct = async(req: Request, res: Response) => {

    const { id } = req.params;
    

    const parsed = updateProductSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid Input"
        })
    }
    try {
        const existingProduct = await prisma.product.findUnique({
            where: {
                id: id as string
            }
        })
        if (!existingProduct) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        const UpdatedProduct = await prisma.product.update({
            where: {
                id: id as string
            },
            data: parsed.data
        })
        return res.status(200).json({
            UpdatedProduct
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error", error
        })
    }
}

export const deleteProduct = async(req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const existingProduct = await prisma.product.findUnique({
            where: {
                id: id as string
            }
        })
        if(!existingProduct) {
            return res.status(404).json({
                message: "Product not found"
            })
        }
        await prisma.product.delete({
            where: {
                id: id as string
            }
        })
        return res.status(200).json({
            message: "Product deleted successfully "
        })
    } catch (error) {   
        return res.status(500).json({
            message: "Server error", error
        })
        
    }
}