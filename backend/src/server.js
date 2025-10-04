import express from "express";
import noteRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

dotenv.config();

console.log(process.env.MONGO_URL);

const app = express();

const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());
app.use(rateLimiter);

app.use("/api/notes",noteRoutes);



connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});