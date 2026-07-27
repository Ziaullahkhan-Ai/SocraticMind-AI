import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Shared Gemini Client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set. API calls will fail unless provided or handled gracefully.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// 1. Core Generation Route (/api/generate)
app.post("/api/generate", async (req, res) => {
  try {
    const { text, topic } = req.body;
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return res.status(400).json({ error: "Please provide valid study material text." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `
ROLE: You are SocraticMind, an elite academic tutor specializing in active recall, concept breakdown, and Socratic learning methodologies.
CONTEXT: The user has provided academic study material and requested learning assistance.
OBJECTIVE: Process the text and return structured JSON containing:
  1. Key summary points (bulleted points).
  2. 3-5 active recall multiple-choice questions (with question, 4 options, correct answer index 0-3, and explanation).
  3. 3-5 core concept flashcards (front: term/concept, back: intuitive explanation, metaphor: real-world metaphor).
RULES:
  - Output ONLY valid JSON matching the exact schema.
  - Do NOT invent facts outside the provided source text.
  - Keep tone encouraging, precise, and academically rigorous.
`.trim();

    const prompt = `Topic context: ${topic || "General Academic Notes"}
Source Material:
${text}

Please generate the structured study bundle with summaryPoints, keyTerms, quizQuestions, and flashcards.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topicTitle: { type: Type.STRING, description: "Descriptive clean title for the study set" },
            overview: { type: Type.STRING, description: "Executive summary paragraph" },
            summaryPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "High-yield core takeaway bullet points",
            },
            keyTerms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  definition: { type: Type.STRING },
                  significance: { type: Type.STRING },
                },
                required: ["term", "definition"],
              },
              description: "Key technical terms extracted with definitions",
            },
            quizQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                  conceptTested: { type: Type.STRING },
                },
                required: ["question", "options", "correctIndex", "explanation"],
              },
              description: "Active recall multiple choice questions (at least 3)",
            },
            flashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  front: { type: Type.STRING },
                  back: { type: Type.STRING },
                  metaphor: { type: Type.STRING },
                  category: { type: Type.STRING },
                },
                required: ["front", "back", "metaphor"],
              },
              description: "Core concept flashcards with intuitive real-world metaphors (at least 3)",
            },
          },
          required: ["topicTitle", "overview", "summaryPoints", "keyTerms", "quizQuestions", "flashcards"],
        },
      },
    });

    const outputText = response.text || "{}";
    const data = JSON.parse(outputText);

    // Sanitize ids if missing
    data.quizQuestions = (data.quizQuestions || []).map((q: any, i: number) => ({
      ...q,
      id: q.id || `q-${Date.now()}-${i}`,
      correctIndex: typeof q.correctIndex === "number" && q.correctIndex >= 0 && q.correctIndex <= 3 ? q.correctIndex : 0,
    }));

    data.flashcards = (data.flashcards || []).map((f: any, i: number) => ({
      ...f,
      id: f.id || `fc-${Date.now()}-${i}`,
    }));

    return res.json({ success: true, data });
  } catch (err: any) {
    console.error("Error in /api/generate:", err);
    return res.status(500).json({
      success: false,
      error: err?.message || "Failed to generate study materials from Gemini API.",
    });
  }
});

// 2. Socratic Interactive Clarification Tutor Route (/api/socratic-chat)
app.post("/api/socratic-chat", async (req, res) => {
  try {
    const { sourceMaterial, userQuestion, history } = req.body;
    if (!userQuestion || typeof userQuestion !== "string") {
      return res.status(400).json({ error: "Please provide a valid question." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `
ROLE: You are SocraticMind, an elite academic tutor specializing in active recall, concept breakdown, and Socratic learning methodologies.
CONTEXT: The student is studying the following academic material:
--- SOURCE MATERIAL START ---
${(sourceMaterial || "General Academic Study Material").slice(0, 4000)}
--- SOURCE MATERIAL END ---

OBJECTIVE: Respond to the student's question using the Socratic dialogue method:
1. Provide a direct, clarifying hint or core concept breakdown without giving away solutions to tests directly.
2. Ask 1 focused, thought-provoking guiding question at the end to check understanding or prompt deeper critical thinking.
3. Use clean Markdown formatting, bullet points when appropriate, and clear conceptual metaphors.
4. Maintain a zero-hallucination policy based strictly on the provided text.
`.trim();

    // Reconstruct messages for model content or chat
    const formattedPrompt = `Student Question: ${userQuestion}\n\nChat History context: ${JSON.stringify(history || []).slice(-1000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: formattedPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({
      success: true,
      reply: response.text || "Could you tell me a bit more about which part feels tricky?",
    });
  } catch (err: any) {
    console.error("Error in /api/socratic-chat:", err);
    return res.status(500).json({
      success: false,
      error: err?.message || "Socratic chat service error.",
    });
  }
});

// Start Express + Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
