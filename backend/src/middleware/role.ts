import type { Request, Response, NextFunction } from "express"


export const adminOnly = (req: Request, res: Response, next: NextFunction) => {
    if(req.user!.role !== "ADMIN") {
        return res.status(400).json({
            message: "Forbidden"
        });
    }
    next();
}

