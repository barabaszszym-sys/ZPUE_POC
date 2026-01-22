import { generateText } from 'ai'
import { openai } from '@ai-sdk/openai'
import { AI_PERSONA } from '@/lib/feedback-types'

export const maxDuration = 30

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export async function POST(req: Request) {
  const { messages, tripContext }: { messages: ChatMessage[]; tripContext?: string } = await req.json()

  const systemPrompt = tripContext 
    ? `${AI_PERSONA.systemPrompt}\n\nKontekst wyjazdu:\n${tripContext}`
    : AI_PERSONA.systemPrompt

  // Convert messages to the format expected by generateText
  const formattedMessages = messages.map(msg => ({
    role: msg.role as 'user' | 'assistant',
    content: msg.content
  }))

  const result = await generateText({
    model: openai('gpt-4o-mini'),
    system: systemPrompt,
    messages: formattedMessages,
    abortSignal: req.signal,
  })

  return Response.json({ text: result.text })
}
