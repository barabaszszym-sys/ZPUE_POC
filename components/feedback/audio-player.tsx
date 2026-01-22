"use client"

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'

interface AudioPlayerProps {
  audioBase64?: string
  autoPlay?: boolean
  onPlayStart?: () => void
  onPlayEnd?: () => void
  className?: string
}

export function AudioPlayer({ 
  audioBase64, 
  autoPlay = false,
  onPlayStart,
  onPlayEnd,
  className 
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (audioBase64) {
      const audio = new Audio(`data:audio/mpeg;base64,${audioBase64}`)
      audioRef.current = audio
      
      audio.onloadedmetadata = () => {
        setDuration(audio.duration)
      }
      
      audio.ontimeupdate = () => {
        setProgress((audio.currentTime / audio.duration) * 100)
      }
      
      audio.onended = () => {
        setIsPlaying(false)
        setProgress(0)
        onPlayEnd?.()
      }
      
      audio.onplay = () => {
        onPlayStart?.()
      }
      
      if (autoPlay) {
        audio.play()
        setIsPlaying(true)
      }
      
      return () => {
        audio.pause()
        audio.src = ''
      }
    }
  }, [audioBase64, autoPlay, onPlayEnd, onPlayStart])

  const togglePlay = () => {
    if (!audioRef.current) return
    
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    audioRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const handleSeek = (value: number[]) => {
    if (!audioRef.current) return
    const newTime = (value[0] / 100) * duration
    audioRef.current.currentTime = newTime
    setProgress(value[0])
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  if (!audioBase64) {
    return null
  }

  return (
    <div className={cn("flex items-center gap-3 p-3 bg-muted rounded-lg", className)}>
      <Button
        size="sm"
        variant="ghost"
        className="h-8 w-8 p-0"
        onClick={togglePlay}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="h-4 w-4" />
        )}
      </Button>
      
      <div className="flex-1">
        <Slider
          value={[progress]}
          onValueChange={handleSeek}
          max={100}
          step={0.1}
          className="cursor-pointer"
        />
      </div>
      
      <span className="text-xs text-muted-foreground min-w-[40px]">
        {formatTime((progress / 100) * duration)}
      </span>
      
      <Button
        size="sm"
        variant="ghost"
        className="h-8 w-8 p-0"
        onClick={toggleMute}
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
      </Button>
    </div>
  )
}
