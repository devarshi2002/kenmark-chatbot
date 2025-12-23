import express, { Request, Response } from "express";
import cors from "cors";
import chatRoute from "./routes/chat";

console.log(">>> Backend file loaded");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Backend is running");
});

app.use("/chat", chatRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
