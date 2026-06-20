import { z } from "zod";

export const grnItemSchema = z.object({
    grnId: z.string(),
    productId: z.string(),
    batchId: z.string(),
    quantity: z.coerce.number().int().positive(),
    purchasePrice: z.coerce.number().positive()
});

export const updateGrnItemSchema = grnItemSchema.partial();

