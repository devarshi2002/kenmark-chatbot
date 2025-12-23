"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAIResponse = getAIResponse;
const axios_1 = __importDefault(require("axios"));
async function getAIResponse(context, userMessage) {
    try {
        const prompt = `
Use ONLY the information below.
Do not add new facts.

Information:
${context}

Question:
${userMessage}
`;
        const response = await axios_1.default.post('http://localhost:11434/api/generate', {
            model: 'phi3',
            prompt,
            stream: false
        }, { timeout: 30000 });
        return response.data?.response?.trim() || '';
    }
    catch (error) {
        console.error('AI Error:', error);
        return '';
    }
}
