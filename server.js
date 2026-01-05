import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express();

// 🔴 THESE TWO LINES MUST BE ABOVE ROUTES
app.use(cors());
app.use(express.json()); // 👈 THIS FIXES req.body

app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
