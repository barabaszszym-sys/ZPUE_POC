"use client"

import { useState, useRef, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Mic, MicOff, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SpeechInputProps {
  onTranscription: (text: string) => void
  onRecordingStart?: () => void
  onRecordingEnd?: () => void
  disabled?: boolean
}

export function SpeechInput({ 
  onTranscription, 
  onRecordingStart, 
  onRecordingEnd,
  disabled 
}: SpeechInputProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [audioLevel, setAudioLevel] = useState(0)
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const analyserRef = useRef<AnalyserNode | null>(null)
  const animationFrameRef = useRef<number | null>(null)

  const updateAudioLevel = useCallback(() => {
    if (!analyserRef.current) return
    
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
    analyserRef.current.getByteFrequencyData(dataArray)
    
    const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length
    setAudioLevel(average / 255)
    
    if (isRecording) {
      animationFrameRef.current = requestAnimationFrame(updateAudioLevel)
    }
  }, [isRecording])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      
      // Setup audio analyser for visualization
      const audioContext = new AudioContext()
      const source = audioContext.createMediaStreamSource(stream)
      const analyser = audioContext.createAnalyser()
      analyser.fftSize = 256
      source.connect(analyser)
      analyserRef.current = analyser
      
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }
      
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        stream.getTracks().forEach(track => track.stop())
        
        // Transcribe
        setIsTranscribing(true)
        try {
          const formData = new FormData()
          formData.append('audio', audioBlob, 'recording.webm')
          
          const response = await fetch('/api/transcribe', {
            method: 'POST',
            body: formData
          })
          
          if (response.ok) {
            const { text } = await response.json()
            if (text) {
              onTranscription(text)
            }
          }
        } catch (error) {
          console.error('Transcription error:', error)
        } finally {
          setIsTranscribing(false)
        }
      }
      
      mediaRecorder.start()
      setIsRecording(true)
      onRecordingStart?.()
      updateAudioLevel()
      
    } catch (error) {
      console.error('Error starting recording:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setAudioLevel(0)
      onRecordingEnd?.()
      
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Audio level visualization */}
      <div className="flex items-center gap-1 h-12">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "w-2 rounded-full transition-all duration-100",
              isRecording ? "bg-red-500" : "bg-muted"
            )}
            style={{
              height: isRecording 
                ? `${Math.max(8, Math.min(48, audioLevel * 100 + (Math.random() * 20 * (i % 2 ? 1 : -1))))}px`
                : '8px'
            }}
          />
        ))}
      </div>
      
      {/* Record button */}
      <Button
        size="lg"
        variant={isRecording ? "destructive" : "default"}
        className={cn(
          "w-16 h-16 rounded-full",
          isRecording && "animate-pulse"
        )}
        onClick={isRecording ? stopRecording : startRecording}
        disabled={disabled || isTranscribing}
      >
        {isTranscribing ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : isRecording ? (
          <MicOff className="w-6 h-6" />
        ) : (
          <Mic className="w-6 h-6" />
        )}
      </Button>
      
      {/* Status text */}
      <p className="text-sm text-muted-foreground">
        {isTranscribing && 'Transkrybuję...'}
        {isRecording && 'Nagrywam - kliknij aby zakończyć'}
        {!isRecording && !isTranscribing && 'Kliknij aby nagrać wiadomość'}
      </p>
    </div>
  )
}
