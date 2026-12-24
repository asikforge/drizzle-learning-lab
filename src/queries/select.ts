import {eq} from "drizzle-orm"
import { db } from "../db"
import { usersTable } from "../db/schema/users"

const main = async ()=>{
    const result = await db.select().from(usersTable)
    console.log("All Datas",result);

    const [Asik] = await db.select().from(usersTable)
    .where(eq(usersTable.email,"asik@gmail.com"))
    console.log("Asik Data",Asik);

    if(!Asik){
        console.log("Not found");
    }else{
        console.log(Asik.name);
    }
    await db.$client.end()
}
main()