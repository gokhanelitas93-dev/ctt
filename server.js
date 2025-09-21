import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/chat", async (req, res) => {
  try {
    const { userId, message } = req.body;
    const r = await client.responses.create({
      model: "gpt-4o-mini",
      input: [
        { role: "system", content: "Sen güvenli, destekleyici bir terapist asistansın." },
        { role: "user", content: message }
      ],
    });
    res.json({ reply: r.output_text });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server listening on", port));
