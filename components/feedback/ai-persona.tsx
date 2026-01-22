"use client"

import { cn } from '@/lib/utils'
import { Bot } from 'lucide-react'

interface AIPersonaProps {
  status: 'idle' | 'listening' | 'thinking' | 'speaking'
  name?: string
}

export function AIPersona({ status, name = 'SerwisPro Assistant' }: AIPersonaProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className={cn(
        "relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300",
        status === 'idle' && "bg-muted",
        status === 'listening' && "bg-blue-100 dark:bg-blue-900/30",
        status === 'thinking' && "bg-amber-100 dark:bg-amber-900/30",
        status === 'speaking' && "bg-green-100 dark:bg-green-900/30"
      )}>
        {/* Animated rings */}
        {status !== 'idle' && (
          <>
            <div className={cn(
              "absolute inset-0 rounded-full animate-ping opacity-20",
              status === 'listening' && "bg-blue-500",
              status === 'thinking' && "bg-amber-500",
              status === 'speaking' && "bg-green-500"
            )} />
            <div className={cn(
              "absolute inset-2 rounded-full animate-pulse opacity-30",
              status === 'listening' && "bg-blue-400",
              status === 'thinking' && "bg-amber-400",
              status === 'speaking' && "bg-green-400"
            )} />
          </>
        )}
        
        {/* Avatar icon */}
        <div className={cn(
          "relative z-10 w-16 h-16 rounded-full flex items-center justify-center",
          status === 'idle' && "bg-muted-foreground/10",
          status === 'listening' && "bg-blue-500",
          status === 'thinking' && "bg-amber-500",
          status === 'speaking' && "bg-green-500"
        )}>
          <Bot className={cn(
            "w-8 h-8",
            status === 'idle' && "text-muted-foreground",
            status !== 'idle' && "text-white"
          )} />
        </div>
      </div>
      
      {/* Name and status */}
      <div className="text-center">
        <p className="font-medium text-sm">{name}</p>
        <p className={cn(
          "text-xs",
          status === 'idle' && "text-muted-foreground",
          status === 'listening' && "text-blue-600 dark:text-blue-400",
          status === 'thinking' && "text-amber-600 dark:text-amber-400",
          status === 'speaking' && "text-green-600 dark:text-green-400"
        )}>
          {status === 'idle' && 'Gotowy do rozmowy'}
          {status === 'listening' && 'Slucham...'}
          {status === 'thinking' && 'Mysle...'}
          {status === 'speaking' && 'Mowie...'}
        </p>
      </div>
    </div>
  )
}
