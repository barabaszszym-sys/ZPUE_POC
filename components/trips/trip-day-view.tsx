"use client"

import type { Trip, Client, Team, Vehicle } from '@/lib/types'
import { TripCard } from './trip-card'
import { Button } from '@/components/ui/button'
import { Plus, CalendarDays } from 'lucide-react'
import { format } from 'date-fns'
import { pl } from 'date-fns/locale'

interface TripDayViewProps {
  selectedDate: Date
  trips: Trip[]
  clients: Client[]
  teams: Team[]
  vehicles: Vehicle[]
  onAddTrip: () => void
  onEditTrip: (trip: Trip) => void
  onDeleteTrip: (tripId: string) => void
}

export function TripDayView({
  selectedDate,
  trips,
  clients,
  teams,
  vehicles,
  onAddTrip,
  onEditTrip,
  onDeleteTrip,
}: TripDayViewProps) {
  const formattedDate = format(selectedDate, "EEEE, d MMMM yyyy", { locale: pl })
  
  const sortedTrips = [...trips].sort((a, b) => a.startTime.localeCompare(b.startTime))
  
  const getClient = (id: string) => clients.find(c => c.id === id)
  const getTeam = (id: string) => teams.find(t => t.id === id)
  const getVehicle = (id: string) => vehicles.find(v => v.id === id)
  
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg text-foreground capitalize">
            {formattedDate}
          </h3>
          <p className="text-sm text-muted-foreground">
            {trips.length} {trips.length === 1 ? 'wyjazd' : trips.length > 1 && trips.length < 5 ? 'wyjazdy' : 'wyjazdów'}
          </p>
        </div>
        <Button onClick={onAddTrip} size="sm">
          <Plus className="h-4 w-4 mr-1" />
          Dodaj
        </Button>
      </div>
      
      <div className="flex-1 overflow-auto">
        {sortedTrips.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <CalendarDays className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground mb-4">
              Brak zaplanowanych wyjazdów na ten dzień
            </p>
            <Button variant="outline" onClick={onAddTrip}>
              <Plus className="h-4 w-4 mr-2" />
              Zaplanuj wyjazd
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedTrips.map(trip => (
              <TripCard
                key={trip.id}
                trip={trip}
                client={getClient(trip.clientId)}
                team={getTeam(trip.teamId)}
                vehicle={getVehicle(trip.vehicleId)}
                onEdit={onEditTrip}
                onDelete={onDeleteTrip}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
