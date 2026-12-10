import express from "express";
import userRouter from "./routes/userRoutes.js";

const app = express();
app.use(express.json());


app.use("/auth/users",userRouter)

export default app;
