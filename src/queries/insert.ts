import { db } from "../db";
import { usersTable } from "../db/schema/users";

const main = async () => {
  const [inserted] = await db
    .insert(usersTable)
    .values({
      name: "Asik Ahmed",
      email: "asik@gmail.com",
      password: "hashed_password_123",
      phone: "01712345678",
      isDone: true,
      isActive: true,
    })
    .returning();
  console.log("Inserted", inserted);
  await db.$client.end();
};
main();
