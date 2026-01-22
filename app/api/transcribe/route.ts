import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export const maxDuration = 60

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const audioFile = formData.get('audio') as File
    
    if (!audioFile) {
      return Response.json({ error: 'No audio file provided' }, { status: 400 })
    }

    const result = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
      language: 'pl',
    })

    return Response.json({ 
      text: result.text,
    })
  } catch (error) {
    console.error('Transcription error:', error)
    return Response.json({ error: 'Transcription failed' }, { status: 500 })
  }
}
