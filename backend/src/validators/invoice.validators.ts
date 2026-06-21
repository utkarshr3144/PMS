import { z } from "zod";

export const invoiceSchema = z.object({
    storeId: z.string(),
    userId: z.string(),
    paymentMode: z.string(),
    status: z.string()
});

export const updateInvoiceSchema = invoiceSchema.partial();

