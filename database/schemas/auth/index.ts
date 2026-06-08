import { int, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const users = sqliteTable(
	"users",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => {
				return Bun.randomUUIDv7();
			}),
        name: text("name").notNull(),
		email: text("email").notNull(),
		password: text("password").notNull(),
		createdAt: int("created_at")
			.notNull()
			.$defaultFn(() => Date.now()),
	},
	(users) => [uniqueIndex("email_index").on(users.email)],
);

export const sessions = sqliteTable(
	"sessions",
	{
		id: text("id")
			.primaryKey()
			.$defaultFn(() => {
				return Bun.randomUUIDv7();
			}),
		userId: text("user_id")
			.notNull()
			.references(() => users.id),
		validUntil: int("valid_until").notNull(),
		createdAt: int("created_at")
			.notNull()
			.$defaultFn(() => Date.now()),
		token: text("token").notNull(),
	},
	(sessions) => [uniqueIndex("token_index").on(sessions.token)],
);
