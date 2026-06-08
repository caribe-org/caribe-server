import Elysia from "elysia";
import { z } from "zod"; 
import { Auth } from "@/auth";


const app = new Elysia({
    prefix: "/auth",
})
.post("/login", async ({ body: { email, password, rememberMe }, status }) => {
    const auth = new Auth(); 
    const result = await auth.login({
        email, 
        password, 
    }); 

    if (!result.data){
        return status(400, {
            message: result.message, 
        } as const); 
    }
}, {
    body: z.object({
        email: z.email(), 
        password: z.string().min(6, "Password must be at least 6 characters long"),
        rememberMe: z.boolean().optional().default(false),
    })
})
.post("/register", async ({ body: { email, password, name }, status }) => {
    const auth = new Auth(); 
}, {
    body: z.object({
        email: z.email(), 
        password: z.string().min(6, "Password must be at least 6 characters long"),
        name: z.string().min(1, "Name is required"),
    })
})

export default app; 