const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/api/health", (req, res) => {
  res.json({ message: "Backend is running" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: "Question is required" });
    }

    const response = await client.responses.create({
      model: "gpt-5.4",
      input: [
        {
          role: "system",
          content:
            "You are a greenhouse dashboard assistant. Answer simply, clearly, and shortly.",
        },
        {
          role: "user",
          content: question,
        },
      ],
    });

    let answer = "No answer received.";

    if (
      response.output &&
      response.output.length > 0 &&
      response.output[0].content &&
      response.output[0].content.length > 0 &&
      response.output[0].content[0].text
    ) {
      answer = response.output[0].content[0].text;
    } else if (response.output_text) {
      answer = response.output_text;
    }

    console.log("Model answer:", answer);

    res.json({ answer });
  } catch (error) {
    console.error("Chatbot error:", error);

    res.status(500).json({
      error: "Chatbot failed",
      details: error.message,
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});