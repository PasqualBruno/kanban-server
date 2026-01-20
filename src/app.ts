import cors from "cors";
import express from "express";
import authRoutes from "./routes/authRoutes";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/unauth", authRoutes);

export default app;
