"use client"

import React from "react"

import type { TripEvent } from '@/lib/types'
import { 
  FileEdit, 
  RefreshCw, 
  CheckSquare, 
  Paperclip,
  MessageSquare,
  Plus
} from 'lucide-react'

interface TripTimelineProps {
  events: TripEvent[]
}

const eventIcons: Record<TripEvent['type'], React.ElementType> = {
  'created': Plus,
  'edited': FileEdit,
  'status_changed': RefreshCw,
  'task_added': CheckSquare,
  'task_completed': CheckSquare,
  'attachment_added': Paperclip,
  'comment_added': MessageSquare,
}

const eventColors: Record<TripEvent['type'], string> = {
  'created': 'bg-green-100 text-green-700',
  'edited': 'bg-blue-100 text-blue-700',
  'status_changed': 'bg-purple-100 text-purple-700',
  'task_added': 'bg-amber-100 text-amber-700',
  'task_completed': 'bg-green-100 text-green-700',
  'attachment_added': 'bg-indigo-100 text-indigo-700',
  'comment_added': 'bg-gray-100 text-gray-700',
}

function formatDate(timestamp: string): string {
  const date = new Date(timestamp)
  return date.toLocaleDateString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function TripTimeline({ events }: TripTimelineProps) {
  const sortedEvents = [...events].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )

  if (sortedEvents.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>Brak zdarzen w historii</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {sortedEvents.map((event, index) => {
        const Icon = eventIcons[event.type]
        const colorClass = eventColors[event.type]
        
        return (
          <div key={event.id} className="flex gap-4">
            <div className="relative flex flex-col items-center">
              <div className={`p-2 rounded-full ${colorClass}`}>
                <Icon className="h-4 w-4" />
              </div>
              {index < sortedEvents.length - 1 && (
                <div className="w-px h-full bg-border absolute top-10" />
              )}
            </div>
            <div className="flex-1 pb-4">
              <p className="text-sm font-medium">{event.description}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {formatDate(event.timestamp)}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
