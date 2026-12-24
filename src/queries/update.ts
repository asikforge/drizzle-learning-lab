import {eq} from "drizzle-orm"
import { db } from "../db"
import { usersTable } from "../db/schema/users"

const main = async ()=>{
    //* updated
    const [updated] = await db.update(usersTable)
    .set({name:"Md.Asik"})
    .where(eq(usersTable.email,"asik@gmail.com"))
    .returning()
    console.log("updated Asik name:",updated);

 //* deleted
    await db.delete(usersTable)
    .where(eq(usersTable.id,1))
    await db.$client.end()

}
main()