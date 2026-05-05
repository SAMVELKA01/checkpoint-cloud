import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ========================
// 🔗 CONNEXION MONGODB
// ========================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Mongo connecté"))
  .catch((err) => console.log("❌ Erreur Mongo :", err));

// ========================
// 📦 MODELE MESSAGE
// ========================
const MessageSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
});

const Message = mongoose.model("Message", MessageSchema);

// ========================
// 🌐 ROUTES API
// ========================

// Test API
app.get("/api", (req, res) => {
  res.send("API OK 🚀");
});

// Get all messages
app.get("/api/messages", async (req, res) => {
  try {
    const messages = await Message.find();
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create message
app.post("/api/messages", async (req, res) => {
  try {
    const newMessage = new Message({
      text: req.body.text,
    });

    await newMessage.save();
    res.json(newMessage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// 🚀 SERVIR REACT BUILD (PROD)
// ========================

const __dirname = path.resolve();

app.use(express.static(path.join(__dirname, "public")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ========================
// 🔥 LANCEMENT SERVEUR
// ========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});