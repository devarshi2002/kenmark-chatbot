import axios from 'axios'

export async function getAIResponse (context: string, userMessage: string) {
  try {
    const prompt = `
Use ONLY the information below.
Do not add new facts.

Information:
${context}

Question:
${userMessage}
`

    const response = await axios.post(
      'http://localhost:11434/api/generate',
      {
        model: 'phi3',
        prompt,
        stream: false
      },
      { timeout: 30000 }
    )

    return response.data?.response?.trim() || ''
  } catch (error) {
    console.error('AI Error:', error)
    return ''
  }
}
