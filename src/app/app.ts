import express, { Application, Request, Response } from "express";
import cors from "cors";

const app: Application = express();

// পার্সার (ডাটা রিড করার জন্য)
app.use(express.json());
app.use(cors());

// চেক করার জন্য একটি রুট
app.get("/", (req: Request, res: Response) => {
  res.send("Smart-Gift Server is Running! 🚀");
});

export default app;
