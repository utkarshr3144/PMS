import  type { Request, Response } from "express";
import { signupSchema, signinSchema } from "../validators/auth.validators.ts";
import { prisma } from "../lib/prisma.ts"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";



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

export const login = async(req: Request, res: Response) => {
   
    const parsed = signinSchema.safeParse(req.body); 
    if(!parsed.success) {
        return res.status(400).json({
            message: "Invalid inputs"
        })
    }

    try {
        const { username, password } = parsed.data;

    const user = await prisma.user.findUnique({
        where:{
            username
        },
        select: {
            id: true,
            username: true,
            role: true,
            storeId: true,
            passwordHash: true
}
    })
    if(!user) {
        return res.status(401).json({
            message: "Invalid credentials"
        })
    }
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
        return res.status(401).json({
            message: "Invalid credentials"
    });
}

    const token = jwt.sign({
        userId: user.id,
        role: user.role,
        storeId: user.storeId,

    },"shhhh", 
    {expiresIn: "7d"});

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false
    })
    res.status(200).json({
        message: "Logged In",
        data: {
            id: user.id,
            username: user.username,
            role: user.role
        }
    })
    } catch (error) {
        return res.status(500).json({
            message: "Server error", error
        })
    }
}

export const me = async (
  req: Request,
  res: Response
) => {

const user = await prisma.user.findUnique({
    where: {
      id: req.user!.userId
    },
    select: {
      id: true,
      name: true,
      username: true,
      role: true,
      storeId: true
    }
  });
  return res.status(200).json(user);
};

export const logout = (req: Request, res: Response) => {

    res.clearCookie("token");
    return res.status(200).json({
        message: "Logged out"
    });
};







