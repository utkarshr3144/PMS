import { z } from "zod";

export const signupSchema = z.object({
    storeName: z.string().min(3),
    address: z.string().min(5),
    gstin: z.string().min(5),

    name: z.string(),
    username: z.string().min(3),
    password: z.string().min(6),

});

export const signinSchema = z.object({
    email: z.string().email(),
    password: z.string()
});




