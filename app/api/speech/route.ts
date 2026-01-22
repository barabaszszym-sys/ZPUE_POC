import { experimental_generateSpeech as generateSpeech } from 'ai'

export const maxDuration = 60

export async function POST(req: Request) {
  try {
    const { text } = await req.json()
    
    if (!text) {
      return Response.json({ error: 'No text provided' }, { status: 400 })
    }

    const result = await generateSpeech({
      model: 'openai/tts-1',
      voice: 'alloy',
      text,
    })

    // Return audio as base64
    const base64Audio = Buffer.from(await result.audio.arrayBuffer()).toString('base64')
    
    return Response.json({ 
      audio: base64Audio,
      contentType: 'audio/mpeg'
    })
  } catch (error) {
    console.error('Speech synthesis error:', error)
    return Response.json({ error: 'Speech synthesis failed' }, { status: 500 })
  }
}
