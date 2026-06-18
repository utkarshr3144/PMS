import type { Request, Response } from "express"
import { productSchema } from "../validators/products.validators";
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
        res.status(500).json({
            message: "Server Error", error
        })
    };
} 