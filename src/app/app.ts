import express, { Application, Request, Response } from "express";
import cors from "cors";
import { UserRoutes } from "./modules/user/user.route.js";

const app: Application = express();

app.use(express.json());
app.use(cors());

app.use("/api/auth", UserRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Smart-Gift Server is Running! 🚀");
});

export default app;
