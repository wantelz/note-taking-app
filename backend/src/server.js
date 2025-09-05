import express from "express";
import cors from "cors";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(express.json()); // Parse JSON bodies: req.body
app.use(rateLimiter);

app.use("/api/notes", notesRoutes);

// Logically first connect to the DB and then start the app
connectDB().then(() =>{
    app.listen(PORT, () => {
        console.log("Server started on port:", PORT);
    })
});