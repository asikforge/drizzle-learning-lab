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

//* Teachers pgTable
// export const teachersTable = pgTable("teachers",{
//     id:integer().primaryKey().generatedAlwaysAsIdentity(),
//     name:varchar({length:100}).notNull(),
//     detp:varchar({length:50}).notNull(),
//     salary:decimal({precision:10,scale:2}).notNull(),
//     phone:varchar("phone",{length:20}).notNull().unique(),
//     subject:varchar("subject",{length:100}).notNull(),
//     qualification:text("qualification"),
//     expreience:integer().default(0).notNull(),
//     isActive:boolean("is_active").default(false).notNull(),
//     joiningDate:timestamp().defaultNow().notNull(),
//     createdAt:timestamp("created_at",{withTimezone:true}).defaultNow().notNull(),
//     updatedAt:timestamp("updated_at",{withTimezone:true}).notNull().defaultNow()
// });
