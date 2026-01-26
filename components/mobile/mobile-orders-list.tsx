"use client"

import Link from "next/link"
import { mockOrders, mockTrips, mockTeams } from "@/lib/mock-data"
import { orderStatusConfig } from "@/lib/types"
import { MapPin, Calendar, ChevronRight, Wrench, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface MobileOrdersListProps {
  teamId: string
}

export function MobileOrdersList({ teamId }: MobileOrdersListProps) {
  const team = mockTeams.find(t => t.id === teamId)
  
  // Znajdz wyjazdy przypisane do tej ekipy
  const teamTrips = mockTrips.filter(trip => trip.teamId === teamId)
  
  // Znajdz zlecenia powiazane z tymi wyjazdami
  const orderIds = [...new Set(teamTrips.filter(t => t.orderId).map(t => t.orderId))]
  const teamOrders = mockOrders.filter(order => orderIds.includes(order.id))

  // Sortuj - najpierw aktywne (in-progress, pending), potem pozostale
  const sortedOrders = [...teamOrders].sort((a, b) => {
    const priorityOrder = ['in-progress', 'pending', 'new', 'evaluation', 'completed', 'rejected', 'archived']
    return priorityOrder.indexOf(a.status) - priorityOrder.indexOf(b.status)
  })

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 pb-3 pt-14">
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
            <h1 className="text-lg font-semibold text-foreground">{team?.name || "Ekipa"}</h1>
            <p className="text-xs text-muted-foreground">{sortedOrders.length} zlecen przypisanych</p>
          </div>
        </div>
      </header>

      {/* Orders list */}
      <div className="flex-1 overflow-auto">
        {sortedOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 p-6 text-center">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
              <Wrench className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">Brak przypisanych zlecen</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {sortedOrders.map((order) => {
              const statusConfig = orderStatusConfig[order.status]
              const trip = teamTrips.find(t => t.orderId === order.id)
              
              return (
                <Link
                  key={order.id}
                  href={`/mobile/zlecenia/${order.id}?teamId=${teamId}`}
                  className="flex items-center gap-3 p-4 hover:bg-accent/50 active:bg-accent transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge 
                        variant="secondary" 
                        className={cn("text-xs", statusConfig.bgColor, statusConfig.color)}
                      >
                        {statusConfig.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground font-mono">
                        {order.orderSymbol}
                      </span>
                    </div>
                    
                    <h3 className="font-medium text-foreground truncate mb-1">
                      {order.clientName}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground truncate mb-2">
                      {order.productType}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate max-w-[120px]">
                          {order.installationAddress.split(',')[0]}
                        </span>
                      </div>
                      {trip && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(trip.date).toLocaleDateString('pl-PL', { 
                              day: 'numeric', 
                              month: 'short' 
                            })}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
