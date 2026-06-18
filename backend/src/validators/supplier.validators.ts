import { z } from "zod";

export const createSuppliersSchema = z.object({
    name: z.string().min(1),
    gstin: z.string(),
    address: z.string().min(1),
    contact : z.string().optional(),
    creditDays: z.number().int().positive().optional()
});

export const updateSupplierSchema = createSuppliersSchema.partial();

