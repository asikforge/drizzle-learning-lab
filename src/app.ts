import { eq } from "drizzle-orm";
import cookieParser from "cookie-parser";

import cors from "cors";
import express, { type Request, type Response } from "express";
import { db } from "./db";
import { usersTable } from "./db/schema/users";

export const app = express();

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
};

//* middleware
app.use(cookieParser());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Asik",
	});
});

//Todo get all datas
app.get("/api/users",async(_req:Request,res:Response)=>{
	const users = await db.select().from(usersTable)
	res.status(200).json({
		success:true,
		message:"Users retrived successfully",
		data:users
	})
})

//Todo create users in postman using
app.post("/api/users",async(req:Request,res:Response)=>{
	const [user] = await db.insert(usersTable).values(req.body).returning()
	res.status(201).json({
		success:true,
		message:"Users created successfully",
		data:user
	})
})

//Todo get single user using id 
app.get("/api/users/:id",async(req:Request,res:Response)=>{
	const id = Number(req.params.id);
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id,id))

	if(!user){
		res.status(404).json({
			success:false,
			message:"User not found"
		})
	}
	res.status(200).json({
		success:true,
		message:"User retrived successfully",
		data:user
	})
})