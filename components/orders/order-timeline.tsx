"use client"

import type { OrderEvent, OrderEventType } from '@/lib/types'
import { 
  FileText, 
  Pencil, 
  RefreshCw, 
  Settings, 
  Truck, 
  CheckCircle,
  MessageSquare,
  Circle
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { pl } from 'date-fns/locale'

interface OrderTimelineProps {
  events: OrderEvent[]
}

const eventConfig: Record<OrderEventType, { 
  icon: typeof FileText; 
  color: string; 
  bgColor: string 
}> = {
  'created': { icon: FileText, color: 'text-green-600', bgColor: 'bg-green-100' },
  'edited': { icon: Pencil, color: 'text-blue-600', bgColor: 'bg-blue-100' },
  'status_changed': { icon: RefreshCw, color: 'text-purple-600', bgColor: 'bg-purple-100' },
  'realization_updated': { icon: Settings, color: 'text-amber-600', bgColor: 'bg-amber-100' },
  'trip_assigned': { icon: Truck, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
  'trip_completed': { icon: CheckCircle, color: 'text-green-600', bgColor: 'bg-green-100' },
  'comment_added': { icon: MessageSquare, color: 'text-gray-600', bgColor: 'bg-gray-100' },
}

export function OrderTimeline({ events }: OrderTimelineProps) {
  // Sortuj od najnowszych
  const sortedEvents = [...events].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )

  if (sortedEvents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <Circle className="h-8 w-8 text-muted-foreground/30 mb-2" />
        <p className="text-sm text-muted-foreground">Brak zdarzen</p>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Linia pionowa */}
      <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

      <div className="space-y-4">
        {sortedEvents.map((event, index) => {
          const config = eventConfig[event.type]
          const Icon = config.icon

          return (
            <div key={event.id} className="relative flex gap-4">
              {/* Ikona */}
              <div 
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${config.bgColor}`}
              >
                <Icon className={`h-4 w-4 ${config.color}`} />
              </div>

              {/* Treść */}
              <div className="flex-1 pt-0.5">
                <p className="text-sm">{event.description}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDistanceToNow(new Date(event.timestamp), { 
                    addSuffix: true, 
                    locale: pl 
                  })}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
