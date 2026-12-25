import {
	boolean,
	integer,
	pgTable,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";

//* usersTable
export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 100 }).notNull(),
	email: varchar({ length: 255 }).notNull().unique(),
	password: varchar({ length: 255 }).notNull(),
	phone: varchar({ length: 20 }).notNull(),
	isDone: boolean("is_done").default(false).notNull(),
	isActive: boolean("is_active").default(false).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});

export type User = typeof usersTable.$inferSelect;

export type NewUser = typeof usersTable.$inferInsert;
