import { z } from "zod";

const signupSchema = z.object({
    username: z.string().min(3),
    


})


