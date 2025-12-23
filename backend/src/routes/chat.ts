import express, { Request, Response } from "express";
import { loadKnowledge } from "../lib/loadKnowledge";
import { searchKnowledge } from "../lib/searchKnowledge";
import { getAIResponse } from "../lib/aiResponse";

const router = express.Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.json({ reply: "Please enter a valid message." });
    }

    const normalizedMessage = message.toLowerCase().trim();

    const greetings = [
      "hi",
      "hello",
      "hey",
      "hii",
      "good morning",
      "good evening",
      "good afternoon"
    ];

    if (greetings.includes(normalizedMessage)) {
      return res.json({
        reply:
          "Hi 👋 I’m the Kenmark AI Assistant. I can help you with company information, services, FAQs, and contact details."
      });
    }

    const knowledge = loadKnowledge();
    const matched = searchKnowledge(knowledge, normalizedMessage);

    if (matched.length === 0) {
      return res.json({
        reply:
          "Sorry, I don't have that information yet. Please ask about Kenmark ITan Solutions."
      });
    }

    // Direct answer (safe)
    const directAnswer = matched[0].answer;
    let finalReply = directAnswer;

    // Optional AI enhancement
    try {
      const context = `Q: ${matched[0].question}\nA: ${matched[0].answer}`;
      const aiReply = await getAIResponse(context, message);

      if (aiReply && aiReply.trim().length > 0) {
        finalReply = aiReply;
      }
    } catch {
      // ignore AI failure
    }

    return res.json({ reply: finalReply });
  } catch (error) {
    console.error("Chat API Error:", error);
    return res.json({
      reply: "Something went wrong. Please try again later."
    });
  }
});

export default router;
