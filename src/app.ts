import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";
import { userRoutes } from "./modules/users/user.route";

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

//*
app.use("/api/users",userRoutes)
