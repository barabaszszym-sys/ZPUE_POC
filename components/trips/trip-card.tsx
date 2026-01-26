"use client"

import Link from 'next/link'
import type { Trip, Client, Team, Vehicle } from '@/lib/types'
import { tripStatusConfig } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, MapPin, Users, Car, Pencil, Trash2, Eye } from 'lucide-react'

interface TripCardProps {
  trip: Trip
  client: Client | undefined
  team: Team | undefined
  vehicle: Vehicle | undefined
  onEdit: (trip: Trip) => void
  onDelete: (tripId: string) => void
}

export function TripCard({ trip, client, team, vehicle, onEdit, onDelete }: TripCardProps) {
  const statusConfig = tripStatusConfig[trip.status]
  
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={`${statusConfig.bgColor} ${statusConfig.color} border-0`}>
                {statusConfig.label}
              </Badge>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {trip.startTime}
                {trip.endTime && ` - ${trip.endTime}`}
              </span>
            </div>
            
            <h4 className="font-semibold text-foreground truncate mb-2">
              {client?.name || 'Nieznany klient'}
            </h4>
            
            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  {client ? `${client.address}, ${client.city}` : 'Brak adresu'}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 shrink-0" />
                <span 
                  className="truncate"
                  style={{ color: team?.color }}
                >
                  {team?.name || 'Brak ekipy'}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Car className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  {vehicle ? `${vehicle.brand} ${vehicle.model} (${vehicle.plateNumber})` : 'Brak pojazdu'}
                </span>
              </div>
            </div>
            
            {trip.notes && (
              <p className="mt-2 text-xs text-muted-foreground italic border-l-2 border-muted pl-2">
                {trip.notes}
              </p>
            )}
          </div>
          
          <div className="flex flex-col gap-1">
            <Link href={`/wyjazdy/${trip.id}`}>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
              >
                <Eye className="h-4 w-4" />
                <span className="sr-only">Podglad</span>
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onEdit(trip)}
            >
              <Pencil className="h-4 w-4" />
              <span className="sr-only">Edytuj</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onDelete(trip.id)}
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Usun</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
