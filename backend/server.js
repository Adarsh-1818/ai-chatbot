import express from "express";
import cors from "cors";
import chatRoute from "./routes/chat.js";

const app = express();

// Allow frontend requests
app.use(cors({
  origin: "http://localhost:5173"  // frontend URL
}));

app.use(express.json());

// Chat route
app.use("/api/chat", chatRoute);

// Start server
app.listen(3000, () => console.log("Backend running on port 3000"));
