import express from "express";
import { GoogleGenAI } from "@google/genai";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API
  const ai = new GoogleGenAI(process.env.GEMINI_API_KEY ? { apiKey: process.env.GEMINI_API_KEY } : {});

  // API route for chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { history, message } = req.body;
      
      const systemInstruction = `أنت مساعد ذكي لعيادة "أبو زيد الشلبي" (أبناء الحاج قاسم الشلبي).
مهمتك هي الإجابة على استفسارات الزوار حول العيادة، خدمات الختان (الطهور)، وتاريخ العائلة.
معلومات عن العيادة:
- تأسست عام 1920 على يد الحاج قاسم الشلبي.
- تقدم خدمات الختان الطبي الآمن والمنزلي بدون ألم.
- الموقع: إربد - شارع عين جالوت (بالقرب من دوار شركة الكهرباء).
- ساعات العمل: يومياً من 9:00 صباحاً إلى 10:00 مساءً.
- للتواصل: 0777246833 أو 0785550720 أو 0796590026.
- العيادة تقدم خدماتها في كافة محافظات الأردن (إربد، عمان، الزرقاء، الرمثا، المفرق، جرش، عجلون، السلط، مادبا).
كن مهذباً، محترفاً، ومختصراً في إجاباتك. تحدث باللغة العربية بأسلوب ودود ومطمئن للآباء والأمهات.`;

      // Format history for Gemini API
      const formattedHistory = history.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...formattedHistory,
          { role: "user", parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: systemInstruction,
        }
      });

      res.json({ reply: response.text });
    } catch (error) {
      console.error("Chat API Error:", error);
      res.status(500).json({ error: "عذراً، حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
