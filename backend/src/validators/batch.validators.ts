import { z } from "zod";

export const baseBatchSchema = z.object({
    productId: z.string(),
    batchNumber: z.string(),
    manufactureDate: z.coerce.date(),
    expiryDate: z.coerce.date(),
    mrp: z.coerce.number().positive(),
    purchasePrice: z.coerce.number().positive(),
    gstPercent: z.coerce.number().positive(),
    stockQty: z.coerce.number().int().positive()
})


export const createbatchSchema = baseBatchSchema.refine(
    data => data.expiryDate > data.manufactureDate, {
        message: "Expiry date must be after manufacture date",
        path: ["expiryDate"]
    }
);

export const updateBatchSchema = baseBatchSchema.partial();



