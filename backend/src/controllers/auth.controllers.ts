import  type { Request, Response } from "express";
import { signupSchema, signinSchema } from "../validators/auth.validators.ts";
import { prisma } from "../lib/prisma.ts"
import bcrypt from "bcrypt";



export const signup = async(req: Request, res: Response) => {

    const parsed = signupSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            error: parsed.error.message
        })
    }
    try {
        const { storeName, address, gstin, name, username, password} = parsed.data;

    const existingUser = await prisma.user.findUnique({ 
        where: {
            username
        }
     });
    if(existingUser) {
        return res.status(409).json({
            message: "User already exists"
        })
    } 
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const result = await prisma.$transaction(async(tx) => {
        const store = await tx.store.create({
            data: {
                name: storeName,
                address,
                gstin
            }
        });

        const newUser = await tx.user.create({
            data: {
                name,
                username,
                passwordHash: hashedPassword,
                role: "ADMIN",
                storeId: store.id,
            },
            select: {
                id: true,
                name: true,
                username: true,
                role: true
            }
        });
        return { store, newUser };

    })
    res.status(201).json({
        message: "Account created successfully",
        store: result.store,
        user: result.newUser
    });

    } catch (error) {
        res.status(500).json({
            message: "Server Error", error
        })
    }
}