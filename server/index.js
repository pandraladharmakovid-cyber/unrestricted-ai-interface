const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

// 🔹 LM Studio Local Server URL
const LM_URL = "http://127.0.0.1:1234/v1/chat/completions";

// 🔹 IMPORTANT: Use the exact API Model Identifier shown in LM Studio
const MODEL_NAME = "llama-3.1-8b-lexi-uncensored-v2";

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await axios.post(LM_URL, {
      model: MODEL_NAME,
      messages: [
        {
          role: "system",
          content: "You are a powerful AI assistant. Be direct and helpful."
        },
        {
          role: "user",
          content: userMessage
        }
      ],
      temperature: 0.7,
      max_tokens: 210
    });

    res.json({
      reply: response.data.choices[0].message.content
    });

  } catch (error) {
    console.error("LM Studio Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Model failed" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
