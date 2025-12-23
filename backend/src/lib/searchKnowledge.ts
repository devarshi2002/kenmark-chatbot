type KnowledgeItem = {
  question: string;
  answer: string;
};


export function searchKnowledge(
  knowledge: KnowledgeItem[],
  userMessage: string
) {
  const normalizedQuery = userMessage
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .trim();

  const queryWords = normalizedQuery.split(" ");

  return knowledge.filter((item) => {
    const normalizedQuestion = item.question
      .toLowerCase()
      .replace(/[^\w\s]/g, "");

    return queryWords.some((word) =>
      normalizedQuestion.includes(word)
    );
  });
}
