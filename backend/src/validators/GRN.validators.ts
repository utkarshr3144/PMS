import { z } from "zod";

export const grnSchema = z.object({
    supplierId: z.string(),
    grnDate: z.coerce.date().optional(),
    totalValue: z.coerce.number().positive()
});

export const updateGrnSchema = grnSchema.partial();