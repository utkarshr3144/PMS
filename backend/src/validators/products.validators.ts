import { z } from "zod";

export const productSchema = z.object({
    productName: z.string().min(1),
    brandName: z.string().min(1),
    saltComposition: z.string().min(1),
    hsnCode: z.string().min(1),
    requiresPresc: z.boolean(),
    category: z.string().min(1)
});

export const updateProductSchema = productSchema.partial();