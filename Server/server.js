// server/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Feedback = require("./models/Feedback");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());            // allow frontend -> backend
app.use(express.json());    
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.post("/feedback", async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: "All fields are required." });

  try {
    const fb = await Feedback.create({ name, email, message });
    return res.status(201).json(fb);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});
app.get("/feedback", async (req, res) => {
  try {
    const items = await Feedback.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => console.log(`🚀 Backend running: http://localhost:${PORT}`));
