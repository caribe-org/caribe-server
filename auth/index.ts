import { parse, z } from "zod";
import { users } from "@/database/schemas";
import { db } from "@/database";
import { eq } from "drizzle-orm";
import { generateAuthToken } from "./sessions";

const loginSchema = z.object({
	email: z.email(),
	password: z.string().min(6, "Password must be at least 6 characters long"),
});

export class Auth {
	constructor() {}

	public async login(data: z.infer<typeof loginSchema>) {
		const parsed = loginSchema.safeParse(data);
		if (!parsed.success) {
			return {
				message: "Invalid login data",
				data: null,
			} as const;
		}
		const { email, password } = parsed.data;
		const [user] = await db
			.select()
			.from(users)
			.where(eq(users.email, email))
			.limit(1);
		if (!user) {
			return {
				message: "User not found",
			};
		}
		const isPasswordValid = Bun.password.verify(password, user.password);
		if (!isPasswordValid) {
			return {
				message: "Invalid credentials",
			};
		}
        const token = generateAuthToken({
            userId: user.id
        }); 
        const validUntil = Date.now()

		return {
			message: "Login successful",
			data: "token", 
		};
	}
}
