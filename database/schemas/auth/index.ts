import { int, sqliteTable, text, index } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => {
      return Bun.randomUUIDv7();
    }),
  email: text("email").notNull(),
  password: text("password").notNull(),
  createdAt: int("created_at")
    .notNull()
    .$defaultFn(() => Date.now()),
});
