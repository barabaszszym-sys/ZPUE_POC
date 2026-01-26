"use client"

import { useMemo } from "react"
import { mockOrders, mockTrips, mockTeams } from "@/lib/mock-data"
import { orderStatusConfig, Order, Trip } from "@/lib/types"
import { MapPin, ChevronRight, Wrench, User, CalendarDays } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface MobileOrdersListProps {
  teamId: string
  onSelectOrder?: (orderId: string) => void
}

interface OrderWithTrip {
  order: Order
  trip: Trip
}

export function MobileOrdersList({ teamId, onSelectOrder }: MobileOrdersListProps) {
  const team = mockTeams.find(t => t.id === teamId)
  
  // Znajdz wyjazdy przypisane do tej ekipy
  const teamTrips = mockTrips.filter(trip => trip.teamId === teamId)
  
  // Znajdz zlecenia powiazane z tymi wyjazdami wraz z datami
  const ordersWithTrips: OrderWithTrip[] = useMemo(() => {
    return teamTrips
      .filter(trip => trip.orderId)
      .map(trip => {
        const order = mockOrders.find(o => o.id === trip.orderId)
        return order ? { order, trip } : null
      })
      .filter((item): item is OrderWithTrip => item !== null)
      .sort((a, b) => new Date(a.trip.date).getTime() - new Date(b.trip.date).getTime())
  }, [teamTrips])

  // Grupuj zlecenia po dacie
  const groupedByDate = useMemo(() => {
    const groups: Record<string, OrderWithTrip[]> = {}
    
    ordersWithTrips.forEach(item => {
      const dateKey = item.trip.date
      if (!groups[dateKey]) {
        groups[dateKey] = []
      }
      groups[dateKey].push(item)
    })
    
    return groups
  }, [ordersWithTrips])

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => 
    new Date(a).getTime() - new Date(b).getTime()
  )

  const formatDateHeader = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    const isToday = date.toDateString() === today.toDateString()
    const isTomorrow = date.toDateString() === tomorrow.toDateString()
    
    if (isToday) return "Dzisiaj"
    if (isTomorrow) return "Jutro"
    
    return date.toLocaleDateString('pl-PL', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })
  }

  return (
    <div className="flex flex-col h-full bg-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white px-4 pb-3 pt-14">
        <div className="flex items-center gap-3">
          {team && (
            <div 
              className="h-10 w-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: team.color }}
            >
              <User className="h-5 w-5 text-white" />
            </div>
          )}
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">{team?.name || "Ekipa"}</h1>
            <p className="text-xs text-zinc-500">{ordersWithTrips.length} zleceń przypisanych</p>
          </div>
        </div>
      </header>

      {/* Orders list */}
      <div className="flex-1 overflow-auto">
        {ordersWithTrips.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 p-6 text-center">
              <div className="h-16 w-16 rounded-full bg-zinc-100 flex items-center justify-center">
                <Wrench className="h-8 w-8 text-zinc-400" />
              </div>
              <p className="text-zinc-500">Brak przypisanych zleceń</p>
            </div>
        ) : (
          <div className="space-y-0">
            {sortedDates.map((dateKey) => (
              <div key={dateKey}>
                {/* Date header */}
                <div className="sticky top-0 z-[5] bg-zinc-100 px-4 py-2 border-b border-zinc-200">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-zinc-500" />
                    <span className="text-sm font-medium text-zinc-700 capitalize">
                      {formatDateHeader(dateKey)}
                    </span>
                    <span className="text-xs text-zinc-500">
                      ({groupedByDate[dateKey].length})
                    </span>
                  </div>
                </div>
                
                {/* Orders for this date */}
                <div className="divide-y divide-zinc-200 bg-white">
                  {groupedByDate[dateKey].map(({ order, trip }) => {
                    const statusConfig = orderStatusConfig[order.status]
                    
                    return (
                      <button
                        key={order.id}
                        onClick={() => onSelectOrder?.(order.id)}
                        className="flex items-center gap-3 p-4 hover:bg-zinc-50 active:bg-zinc-100 transition-colors w-full text-left"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge 
                              variant="secondary" 
                              className={cn("text-xs", statusConfig.bgColor, statusConfig.color)}
                            >
                              {statusConfig.label}
                            </Badge>
                            <span className="text-xs text-zinc-500 font-mono">
                              {order.orderSymbol}
                            </span>
                          </div>
                          
                          <h3 className="font-medium text-zinc-900 truncate mb-1">
                            {order.clientName}
                          </h3>
                          
                          <p className="text-sm text-zinc-500 truncate mb-2">
                            {order.productType}
                          </p>
                          
                          <div className="flex items-center gap-4 text-xs text-zinc-500">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span className="truncate max-w-[120px]">
                                {order.installationAddress.split(',')[0]}
                              </span>
                            </div>
                            <span>{trip.startTime}</span>
                          </div>
                        </div>
                        
                        <ChevronRight className="h-5 w-5 text-zinc-400 flex-shrink-0" />
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
