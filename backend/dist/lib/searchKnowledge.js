"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchKnowledge = searchKnowledge;
function searchKnowledge(knowledge, userMessage) {
    const normalizedQuery = userMessage
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .trim();
    const queryWords = normalizedQuery.split(" ");
    return knowledge.filter((item) => {
        const normalizedQuestion = item.question
            .toLowerCase()
            .replace(/[^\w\s]/g, "");
        return queryWords.some((word) => normalizedQuestion.includes(word));
    });
}
