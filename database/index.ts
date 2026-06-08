import { drizzle } from "drizzle-orm/d1"; 

export const db = drizzle(process.env.D1_DATABASE_URL!);