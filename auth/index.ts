import { z } from "zod"; 

const loginSchema = z.object({
    email: z.email(), 
    password: z.string().min(6, "Password must be at least 6 characters long")
})


export class Auth {
    constructor(){

    }

    public async login(data: z.infer<typeof loginSchema>) {
        const parsed = loginSchema.safeParse(data); 
        if (!parsed.success) {
            return {
                message: "Invalid login data", 
                data: null, 
            } as const; 
        }

        return {
            message: "Login successful",
            data: "random-token"
        }

    }
}