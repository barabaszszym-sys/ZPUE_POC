"use client"

import type { Trip, Client, Team, Vehicle } from '@/lib/types'
import { format, parseISO } from 'date-fns'
import { pl } from 'date-fns/locale'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MoreHorizontal, Pencil, Trash2, Eye } from 'lucide-react'
import { useRouter } from 'next/navigation'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface TripListViewProps {
  trips: Trip[]
  clients: Client[]
  teams: Team[]
  vehicles: Vehicle[]
  onEditTrip: (trip: Trip) => void
  onDeleteTrip: (tripId: string) => void
}

const statusLabels: Record<Trip['status'], string> = {
  planned: 'Zaplanowany',
  'in-progress': 'W trakcie',
  completed: 'Zakończony',
  cancelled: 'Anulowany',
}

const statusColors: Record<Trip['status'], string> = {
  planned: 'bg-blue-100 text-blue-800 hover:bg-blue-100',
  'in-progress': 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
  completed: 'bg-green-100 text-green-800 hover:bg-green-100',
  cancelled: 'bg-gray-100 text-gray-800 hover:bg-gray-100',
}

export function TripListView({
  trips,
  clients,
  teams,
  vehicles,
  onEditTrip,
  onDeleteTrip,
}: TripListViewProps) {
  const router = useRouter()
  const getClient = (clientId: string) => clients.find(c => c.id === clientId)
  const getTeam = (teamId: string) => teams.find(t => t.id === teamId)
  const getVehicle = (vehicleId: string) => vehicles.find(v => v.id === vehicleId)
  
  // Sortowanie po dacie (najnowsze najpierw)
  const sortedTrips = [...trips].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.startTime || '00:00'}`)
    const dateB = new Date(`${b.date}T${b.startTime || '00:00'}`)
    return dateA.getTime() - dateB.getTime()
  })

  if (trips.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground">Brak wyjazdów do wyświetlenia</p>
        <p className="text-sm text-muted-foreground mt-1">Zmień filtry lub dodaj nowy wyjazd</p>
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Klient</TableHead>
            <TableHead className="w-[150px]">Data wyjazdu</TableHead>
            <TableHead className="w-[150px]">Ekipa</TableHead>
            <TableHead className="w-[150px]">Samochód</TableHead>
            <TableHead className="w-[120px]">Status</TableHead>
            <TableHead className="w-[60px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedTrips.map((trip) => {
            const client = getClient(trip.clientId)
            const team = getTeam(trip.teamId)
            const vehicle = getVehicle(trip.vehicleId)
            
            return (
              <TableRow 
                key={trip.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => router.push(`/wyjazdy/${trip.id}`)}
              >
                <TableCell>
                  <div>
                    <p className="font-medium">{client?.name || 'Nieznany klient'}</p>
                    <p className="text-xs text-muted-foreground">
                      {client?.address}, {client?.city}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">
                      {format(parseISO(trip.date), 'd MMMM yyyy', { locale: pl })}
                    </p>
                    {trip.startTime && (
                      <p className="text-xs text-muted-foreground">
                        {trip.startTime}{trip.endTime && ` - ${trip.endTime}`}
                      </p>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: team?.color || '#6b7280' }}
                    />
                    <span className="text-sm">{team?.name || 'Nieznana ekipa'}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{vehicle?.name || 'Nieznany pojazd'}</p>
                    <p className="text-xs text-muted-foreground">{vehicle?.plateNumber}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={statusColors[trip.status]}>
                    {statusLabels[trip.status]}
                  </Badge>
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Otworz menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => router.push(`/wyjazdy/${trip.id}`)}>
                        <Eye className="h-4 w-4 mr-2" />
                        Podglad
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEditTrip(trip)}>
                        <Pencil className="h-4 w-4 mr-2" />
                        Edytuj
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => onDeleteTrip(trip.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Usun
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
