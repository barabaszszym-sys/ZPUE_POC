"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { Trip, Team, Vehicle, Order, OrderEvent } from '@/lib/types'
import { tripStatusConfig } from '@/lib/types'
import { getTrips, getTeams, getVehicles, getClients, getEquipment, saveTrip, saveOrder } from '@/lib/local-storage'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TripDialog } from '@/components/trips/trip-dialog'
import { Truck, Plus, Calendar, Users, Car, Eye } from 'lucide-react'
import { format } from 'date-fns'
import { pl } from 'date-fns/locale'

interface OrderTripsWidgetProps {
  order: Order
  onTripAdded?: (trip: Trip) => void
}

export function OrderTripsWidget({ order, onTripAdded }: OrderTripsWidgetProps) {
  const [trips, setTrips] = useState<Trip[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    // Pobierz wyjazdy powiazane z tym zleceniem
    const allTrips = getTrips()
    const orderTrips = allTrips.filter(t => t.orderId === order.id)
    setTrips(orderTrips)
    setTeams(getTeams())
    setVehicles(getVehicles())
  }, [order.id])

  const handleSaveTrip = (trip: Trip) => {
    // Zapisz wyjazd
    saveTrip(trip)
    
    // Dodaj event do zlecenia
    const newEvent: OrderEvent = {
      id: `event-${Date.now()}`,
      type: 'trip_assigned',
      description: `Przypisano wyjazd na ${format(new Date(trip.date), 'd MMMM yyyy', { locale: pl })}`,
      timestamp: new Date().toISOString(),
      metadata: { tripId: trip.id, tripDate: trip.date }
    }
    const events = order.events || []
    const updatedOrder = { ...order, events: [...events, newEvent] }
    saveOrder(updatedOrder)
    
    // Odswierz liste
    const allTrips = getTrips()
    const orderTrips = allTrips.filter(t => t.orderId === order.id)
    setTrips(orderTrips)
    
    if (onTripAdded) {
      onTripAdded(trip)
    }
  }

  const getTeamName = (teamId: string) => {
    const team = teams.find(t => t.id === teamId)
    return team?.name || 'Nieznana ekipa'
  }

  const getTeamColor = (teamId: string) => {
    const team = teams.find(t => t.id === teamId)
    return team?.color || '#888'
  }

  const getVehicleInfo = (vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId)
    return vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Nieznany pojazd'
  }

  return (
    <>
      <Card>
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Truck className="h-4 w-4" />
            Wyjazdy
          </CardTitle>
          <Button size="sm" onClick={() => setDialogOpen(true)} className="gap-1">
            <Plus className="h-3 w-3" />
            Dodaj wyjazd
          </Button>
        </CardHeader>
        <CardContent>
          {trips.length === 0 ? (
            <div className="text-center py-8">
              <Truck className="h-12 w-12 mx-auto text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground mb-4">
                Brak przypisanych wyjazdow
              </p>
              <Button variant="outline" onClick={() => setDialogOpen(true)} className="gap-2 bg-transparent">
                <Plus className="h-4 w-4" />
                Dodaj pierwszy wyjazd
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {trips.map(trip => {
                const statusConfig = tripStatusConfig[trip.status]
                return (
                  <div 
                    key={trip.id} 
                    className="p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium text-sm">
                          {format(new Date(trip.date), 'd MMMM yyyy', { locale: pl })}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {trip.startTime}
                          {trip.endTime && ` - ${trip.endTime}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${statusConfig.bgColor} ${statusConfig.color} border-0 text-xs`}>
                          {statusConfig.label}
                        </Badge>
                        <Link href={`/wyjazdy/${trip.id}`}>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: getTeamColor(trip.teamId) }}
                        />
                        <span>{getTeamName(trip.teamId)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Car className="h-3 w-3" />
                        <span>{getVehicleInfo(trip.vehicleId)}</span>
                      </div>
                    </div>
                    
                    {trip.notes && (
                      <div className="mt-2 pt-2 border-t">
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {trip.notes}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <TripDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        trip={null}
        selectedDate={new Date()}
        clients={getClients()}
        teams={teams}
        vehicles={vehicles}
        equipment={getEquipment()}
        onSave={handleSaveTrip}
        forOrder={order}
      />
    </>
  )
}
