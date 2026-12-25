import { eq } from "drizzle-orm";
import { db } from "../../db";
import { usersTable, type NewUser } from "../../db/schema/users";

//Todo findAll
export const findAll = () => {
  return db.select().from(usersTable);
};

//Todo findById
export const findById = async (id: number) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, id));
  return user;
};

//Todo findByEmail
export const findByEmail = async (email: string) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));
  return user;
};

//Todo create
export const create = async (data: NewUser) => {
  const [user] = await db.insert(usersTable).values(data).returning();

  if (!user) throw new Error("Failed to create user");
  return user;
};

//Todo update
export const update = async (id: number, data: Partial<NewUser>) => {
  if (Object.keys(data).length === 0) {
    throw new Error("Update data cannot be empty");
  }

  const [user] = await db
    .update(usersTable)
    .set(data)
    .where(eq(usersTable.id, id))
    .returning();
  return user;
};

//Todo remove
export const remove = async (id: number) => {
  const [user] = await db
    .delete(usersTable)
    .where(eq(usersTable.id, id))
    .returning();
  return user;
};
