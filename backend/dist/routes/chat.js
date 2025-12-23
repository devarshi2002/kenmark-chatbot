"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const loadKnowledge_1 = require("../lib/loadKnowledge");
const searchKnowledge_1 = require("../lib/searchKnowledge");
const aiResponse_1 = require("../lib/aiResponse");
const router = express_1.default.Router();
router.post("/", async (req, res) => {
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
                reply: "Hi 👋 I’m the Kenmark AI Assistant. I can help you with company information, services, FAQs, and contact details."
            });
        }
        const knowledge = (0, loadKnowledge_1.loadKnowledge)();
        const matched = (0, searchKnowledge_1.searchKnowledge)(knowledge, normalizedMessage);
        if (matched.length === 0) {
            return res.json({
                reply: "Sorry, I don't have that information yet. Please ask about Kenmark ITan Solutions."
            });
        }
        // Direct answer (safe)
        const directAnswer = matched[0].answer;
        let finalReply = directAnswer;
        // Optional AI enhancement
        try {
            const context = `Q: ${matched[0].question}\nA: ${matched[0].answer}`;
            const aiReply = await (0, aiResponse_1.getAIResponse)(context, message);
            if (aiReply && aiReply.trim().length > 0) {
                finalReply = aiReply;
            }
        }
        catch {
            // ignore AI failure
        }
        return res.json({ reply: finalReply });
    }
    catch (error) {
        console.error("Chat API Error:", error);
        return res.json({
            reply: "Something went wrong. Please try again later."
        });
    }
});
exports.default = router;
