import express from "express";
import noteRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

console.log(process.env.MONGO_URL);

const app = express();

const PORT = process.env.PORT || 5002;

connectDB();

app.use("/api/notes",noteRoutes);



app.listen(PORT, () => {
    console.log("Server Started! Congo!!");
})

// mongodb+srv://anikdeyshaon_db_user:rEryc4xYp9Gjqqz4@cluster0.r6cgfkk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0