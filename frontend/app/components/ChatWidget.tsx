'use client'

import { useEffect, useRef, useState } from 'react'

type Message = {
  role: 'user' | 'bot'
  text: string
}

export default function ChatWidget () {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text:
        'Hi 👋 I’m the Kenmark AI Assistant. I can help you with company information, services, and FAQs.'
    }
  ])

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function sendMessage () {
    if (!input.trim()) return

    const userText = input
    setInput('')

    setMessages(prev => [...prev, { role: 'user', text: userText }])
    setLoading(true)

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText })
      })

      const data = await res.json()

      setMessages(prev => [
        ...prev,
        {
          role: 'bot',
          text:
            typeof data.reply === 'string' && data.reply.trim().length > 0
              ? data.reply
              : "Sorry, I don't have that information yet."
        }
      ])
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'bot', text: 'Sorry, something went wrong.' }
      ])
    }

    setLoading(false)
  }

  return (
    <div className='fixed bottom-4 right-4 w-80 bg-white shadow-xl rounded-lg border'>
      {/* Header */}
      <div className='p-3 font-bold border-b text-gray-900'>
        Kenmark AI Assistant
      </div>

      {/* Messages */}
      <div className='p-3 h-64 overflow-y-auto text-sm space-y-4'>
        {messages.map((msg, index) => {
          const prev = messages[index - 1]
          const isNewGroup = !prev || prev.role !== msg.role

          return (
            <div key={index}>
              {isNewGroup && (
                <div
                  className={`text-xs mb-1 font-semibold ${
                    msg.role === 'user'
                      ? 'text-right text-blue-600'
                      : 'text-gray-600'
                  }`}
                >
                  {msg.role === 'user' ? 'You' : 'Bot'}
                </div>
              )}

              <div className='w-full flex'>
                <div
                  className={`px-3 py-2 rounded max-w-[80%] break-words ${
                    msg.role === 'user'
                      ? 'ml-auto bg-blue-600 text-white text-right'
                      : 'mr-auto bg-gray-100 text-gray-900'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          )
        })}

        {loading && (
          <div className='text-xs text-gray-500'>Bot is typing...</div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className='px-3 text-xs text-gray-500'>
        Try asking:
        <ul className='list-disc ml-4'>
          <li>What services does Kenmark ITan Solutions offer?</li>
          <li>What is Kenmark ITan Solutions?</li>
          <li>How can I contact the company?</li>
        </ul>
      </div>

      {/* Input */}
      <div className='flex p-2 gap-2 border-t'>
        <input
          className='border p-2 flex-1 rounded text-gray-900'
          placeholder='Ask something...'
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
        />
        <button
          className='bg-blue-600 text-white px-4 rounded disabled:opacity-50'
          onClick={sendMessage}
          disabled={loading}
        >
          Send
        </button>
      </div>
    </div>
  )
}
