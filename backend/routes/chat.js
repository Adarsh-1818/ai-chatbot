import express from "express";
import { openai } from "../openai.js"; // Make sure openai.js loads apiKey from .env
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Optional: simple knowledge base (not needed for mini ChatGPT)
const knowledgePath = path.join(__dirname, "../data/knowledge.json");
let knowledge = [];
if (fs.existsSync(knowledgePath)) {
  knowledge = JSON.parse(fs.readFileSync(knowledgePath, "utf-8"));
}

router.post("/", async (req, res) => {
  const { message } = req.body;

  if (!message) return res.status(400).json({ error: "No message provided" });

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: message },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    const aiMessage = response.choices[0].message.content;
    res.json({ message: aiMessage });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI error" });
  }
});

export default router;
