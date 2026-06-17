import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authMiddleware = (req: Request, res:Response, next: NextFunction) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
    });
  }
  try {
    const decoded = jwt.verify(token, "shhhh") as {
        userId: string;
        role: string;
        storeId: string;
    } ;

    req.user = decoded;

    next();

  } catch (error) {
        return res.status(401).json({
            message: "Invalid token"
    });
  }
}