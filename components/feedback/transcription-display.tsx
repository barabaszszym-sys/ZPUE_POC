"use client"

import { cn } from '@/lib/utils'
import { User, Bot } from 'lucide-react'
import { AudioPlayer } from './audio-player'

interface Message {
  role: 'user' | 'assistant'
  content: string
  audioBase64?: string
}

interface TranscriptionDisplayProps {
  messages: Message[]
  isLoading?: boolean
  onAudioPlay?: () => void
  onAudioEnd?: () => void
}

export function TranscriptionDisplay({ 
  messages, 
  isLoading,
  onAudioPlay,
  onAudioEnd
}: TranscriptionDisplayProps) {
  return (
    <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto p-4">
      {messages.map((message, index) => (
        <div
          key={index}
          className={cn(
            "flex gap-3",
            message.role === 'user' && "flex-row-reverse"
          )}
        >
          {/* Avatar */}
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
            message.role === 'user' ? "bg-primary" : "bg-muted"
          )}>
            {message.role === 'user' ? (
              <User className="w-4 h-4 text-primary-foreground" />
            ) : (
              <Bot className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
          
          {/* Message content */}
          <div className={cn(
            "flex flex-col gap-2 max-w-[80%]",
            message.role === 'user' && "items-end"
          )}>
            <div className={cn(
              "rounded-lg px-4 py-2",
              message.role === 'user' 
                ? "bg-primary text-primary-foreground" 
                : "bg-muted"
            )}>
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
            
            {/* Audio player for assistant messages */}
            {message.role === 'assistant' && message.audioBase64 && (
              <AudioPlayer 
                audioBase64={message.audioBase64}
                autoPlay={index === messages.length - 1}
                onPlayStart={onAudioPlay}
                onPlayEnd={onAudioEnd}
                className="w-full"
              />
            )}
          </div>
        </div>
      ))}
      
      {/* Loading indicator */}
      {isLoading && (
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-muted">
            <Bot className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="bg-muted rounded-lg px-4 py-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
