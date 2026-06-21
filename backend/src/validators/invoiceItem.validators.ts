import { z } from "zod";

export const invoiceItemSchema = z.object({
    invoiceId: z.string(),
    productId: z.string(),
    batchId: z.string(),
    quantity: z.coerce.number().int().positive(),
    price: z.coerce.number().positive(),
    tax: z.coerce.number().positive(),
    lineTotal: z.coerce.number().positive()
});

export const updateInvoiceItemSchema = invoiceItemSchema.partial();

