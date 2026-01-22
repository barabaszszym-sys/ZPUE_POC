"use client"

import dynamic from 'next/dynamic'
import type { Trip, Client, Team, Vehicle } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'

interface TripMapProps {
  trips: Trip[]
  clients: Client[]
  teams: Team[]
  vehicles: Vehicle[]
  onEditTrip: (trip: Trip) => void
  onDeleteTrip: (tripId: string) => void
}

const TripMapInner = dynamic(
  () => import('./trip-map-inner').then(mod => mod.TripMapInner),
  { 
    ssr: false,
    loading: () => (
      <Card className="w-full h-[600px] flex items-center justify-center">
        <CardContent className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <div className="text-muted-foreground">Ladowanie mapy...</div>
        </CardContent>
      </Card>
    )
  }
)

export function TripMap({ 
  trips, 
  clients, 
  teams, 
  vehicles,
}: TripMapProps) {
  return (
    <TripMapInner 
      trips={trips}
      clients={clients}
      teams={teams}
      vehicles={vehicles}
    />
  )
}
