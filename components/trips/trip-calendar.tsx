"use client"

import { useState, useEffect, useCallback, useMemo } from 'react'
import type { Trip, Client, Team, Vehicle, Equipment } from '@/lib/types'
import { getTrips, getClients, getTeams, getVehicles, getEquipment, saveTrip, deleteTrip } from '@/lib/local-storage'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent } from '@/components/ui/card'
import { TripDayView } from './trip-day-view'
import { TripDialog } from './trip-dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { format } from 'date-fns'
import { pl } from 'date-fns/locale'
import { X, Filter, CalendarDays, List, Plus, Map } from 'lucide-react'
import type { DayButtonProps } from 'react-day-picker'
import { TripListView } from './trip-list-view'
import { TripMap } from './trip-map'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface TripCalendarProps {
  mode?: 'calendar' | 'list' | 'both' | 'list-map'
}

export function TripCalendar({ mode = 'both' }: TripCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [trips, setTrips] = useState<Trip[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [equipment, setEquipment] = useState<Equipment[]>([])
  
  // Widok - ustaw domyślny na podstawie mode
  const [viewMode, setViewMode] = useState<'calendar' | 'list' | 'map'>(() => {
    if (mode === 'list' || mode === 'list-map') return 'list'
    return 'calendar'
  })
  
  // Filtry
  const [filterClient, setFilterClient] = useState<string>('')
  const [filterAddress, setFilterAddress] = useState<string>('')
  const [filterTeam, setFilterTeam] = useState<string>('')
  const [filterVehicle, setFilterVehicle] = useState<string>('')
  
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [tripToDelete, setTripToDelete] = useState<string | null>(null)
  
  const loadData = useCallback(() => {
    setTrips(getTrips())
    setClients(getClients())
    setTeams(getTeams())
    setVehicles(getVehicles())
    setEquipment(getEquipment())
  }, [])
  
  useEffect(() => {
    loadData()
  }, [loadData])
  
  // Filtrowanie wyjazdów
  const filteredTrips = useMemo(() => {
    return trips.filter(trip => {
      // Filtr klienta
      if (filterClient && trip.clientId !== filterClient) {
        return false
      }
      
      // Filtr adresu
      if (filterAddress) {
        const client = clients.find(c => c.id === trip.clientId)
        const fullAddress = `${client?.address || ''} ${client?.city || ''}`.toLowerCase()
        if (!fullAddress.includes(filterAddress.toLowerCase())) {
          return false
        }
      }
      
      // Filtr ekipy
      if (filterTeam && trip.teamId !== filterTeam) {
        return false
      }
      
      // Filtr samochodu
      if (filterVehicle && trip.vehicleId !== filterVehicle) {
        return false
      }
      
      return true
    })
  }, [trips, filterClient, filterAddress, filterTeam, filterVehicle, clients])
  
  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd')
  const tripsForSelectedDate = filteredTrips.filter(trip => trip.date === selectedDateStr)
  
  // Oblicz dni z wyjazdami dla kalendarza (używaj przefiltrowanych)
  const daysWithTrips = filteredTrips.reduce((acc, trip) => {
    if (!acc[trip.date]) {
      acc[trip.date] = []
    }
    acc[trip.date].push(trip)
    return acc
  }, {} as Record<string, Trip[]>)
  
  const hasActiveFilters = filterClient || filterAddress || filterTeam || filterVehicle
  
  const clearFilters = () => {
    setFilterClient('')
    setFilterAddress('')
    setFilterTeam('')
    setFilterVehicle('')
  }
  
  const handleAddTrip = () => {
    setEditingTrip(null)
    setDialogOpen(true)
  }
  
  const handleEditTrip = (trip: Trip) => {
    setEditingTrip(trip)
    setDialogOpen(true)
  }
  
  const handleDeleteClick = (tripId: string) => {
    setTripToDelete(tripId)
    setDeleteDialogOpen(true)
  }
  
  const handleConfirmDelete = () => {
    if (tripToDelete) {
      deleteTrip(tripToDelete)
      loadData()
    }
    setDeleteDialogOpen(false)
    setTripToDelete(null)
  }
  
  const handleSaveTrip = (trip: Trip) => {
    saveTrip(trip)
    loadData()
  }
  
  return (
    <div className="space-y-6">
      {/* Przełącznik widoku i przycisk dodawania */}
      <div className="flex items-center justify-between">
        {mode === 'both' ? (
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'calendar' | 'list')}>
            <TabsList>
              <TabsTrigger value="calendar" className="gap-2">
                <CalendarDays className="h-4 w-4" />
                Kalendarz
              </TabsTrigger>
              <TabsTrigger value="list" className="gap-2">
                <List className="h-4 w-4" />
                Lista
              </TabsTrigger>
            </TabsList>
          </Tabs>
        ) : mode === 'list-map' ? (
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'list' | 'map')}>
            <TabsList>
              <TabsTrigger value="list" className="gap-2">
                <List className="h-4 w-4" />
                Lista
              </TabsTrigger>
              <TabsTrigger value="map" className="gap-2">
                <Map className="h-4 w-4" />
                Mapa
              </TabsTrigger>
            </TabsList>
          </Tabs>
        ) : (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {mode === 'calendar' ? (
              <>
                <CalendarDays className="h-4 w-4" />
                <span>Widok kalendarza</span>
              </>
            ) : (
              <>
                <List className="h-4 w-4" />
                <span>Lista wyjazdów</span>
              </>
            )}
          </div>
        )}
        <Button onClick={handleAddTrip} className="gap-2">
          <Plus className="h-4 w-4" />
          Dodaj wyjazd
        </Button>
      </div>
      
      {/* Filtry */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium text-sm">Filtry</span>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3 mr-1" />
                Wyczyść filtry
              </Button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Filtr klienta */}
            <div className="space-y-2">
              <Label htmlFor="filter-client" className="text-xs">Klient</Label>
              <Select value={filterClient} onValueChange={(val) => setFilterClient(val === 'all' ? '' : val)}>
                <SelectTrigger id="filter-client" className="h-9">
                  <SelectValue placeholder="Wszyscy klienci" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszyscy klienci</SelectItem>
                  {clients.map(client => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {/* Filtr adresu */}
            <div className="space-y-2">
              <Label htmlFor="filter-address" className="text-xs">Adres</Label>
              <Input
                id="filter-address"
                placeholder="Szukaj adresu..."
                value={filterAddress}
                onChange={(e) => setFilterAddress(e.target.value)}
                className="h-9"
              />
            </div>
            
            {/* Filtr ekipy */}
            <div className="space-y-2">
              <Label htmlFor="filter-team" className="text-xs">Ekipa</Label>
              <Select value={filterTeam} onValueChange={(val) => setFilterTeam(val === 'all' ? '' : val)}>
                <SelectTrigger id="filter-team" className="h-9">
                  <SelectValue placeholder="Wszystkie ekipy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszystkie ekipy</SelectItem>
                  {teams.map(team => (
                    <SelectItem key={team.id} value={team.id}>
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: team.color }}
                        />
                        {team.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {/* Filtr samochodu */}
            <div className="space-y-2">
              <Label htmlFor="filter-vehicle" className="text-xs">Samochód</Label>
              <Select value={filterVehicle} onValueChange={(val) => setFilterVehicle(val === 'all' ? '' : val)}>
                <SelectTrigger id="filter-vehicle" className="h-9">
                  <SelectValue placeholder="Wszystkie samochody" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszystkie samochody</SelectItem>
                  {vehicles.map(vehicle => (
                    <SelectItem key={vehicle.id} value={vehicle.id}>
                      {vehicle.brand} {vehicle.model} ({vehicle.plateNumber})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-t">
              <p className="text-xs text-muted-foreground">
                Znaleziono <span className="font-medium text-foreground">{filteredTrips.length}</span> wyjazdów
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {(mode === 'calendar' || (mode === 'both' && viewMode === 'calendar')) ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Kalendarz */}
          <Card className="lg:col-span-3">
            <CardContent className="p-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                locale={pl}
                className="w-full"
                components={{
                  DayButton: (props: DayButtonProps) => {
                    const { day, modifiers, ...buttonProps } = props
                    const dateStr = format(day.date, 'yyyy-MM-dd')
                    const dayTrips = daysWithTrips[dateStr] || []
                    const tripCount = dayTrips.length
                    const hasTrips = tripCount > 0
                    
                    // Pobierz kolory ekip dla tego dnia
                    const teamColors = [...new Set(dayTrips.map(t => {
                      const team = teams.find(tm => tm.id === t.teamId)
                      return team?.color || '#6b7280'
                    }))]
                    
                    const isSelected = modifiers.selected
                    const isToday = modifiers.today
                    const isOutside = modifiers.outside
                    
                    return (
                      <button
                        {...buttonProps}
                        className={`
                          relative w-full aspect-square p-1 flex flex-col items-center justify-center rounded-md text-sm
                          hover:bg-accent hover:text-accent-foreground
                          focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1
                          ${isSelected ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground' : ''}
                          ${isToday && !isSelected ? 'bg-accent text-accent-foreground' : ''}
                          ${isOutside ? 'text-muted-foreground opacity-50' : ''}
                        `}
                      >
                        <span className={hasTrips && !isSelected ? 'font-bold' : ''}>
                          {day.date.getDate()}
                        </span>
                        {hasTrips && (
                          <>
                            {/* Indicator ilości wyjazdów */}
                            <div className={`
                              absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] text-[9px] font-bold rounded-full 
                              flex items-center justify-center px-0.5
                              ${isSelected ? 'bg-primary-foreground text-primary' : 'bg-primary text-primary-foreground'}
                            `}>
                              {tripCount}
                            </div>
                            {/* Kropki kolorów ekip */}
                            <div className="flex gap-0.5 mt-0.5">
                              {teamColors.slice(0, 3).map((color, i) => (
                                <div
                                  key={i}
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ backgroundColor: color }}
                                />
                              ))}
                              {teamColors.length > 3 && (
                                <span className="text-[8px] text-muted-foreground">+</span>
                              )}
                            </div>
                          </>
                        )}
                      </button>
                    )
                  }
                }}
              />
              
              {/* Legenda ekip */}
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs font-medium text-muted-foreground mb-2">Legenda ekip</p>
                <div className="space-y-1">
                  {teams.map(team => (
                    <div key={team.id} className="flex items-center gap-2 text-sm">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: team.color }}
                      />
                      <span>{team.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Widok dnia */}
          <Card className="lg:col-span-1">
            <CardContent className="p-4 h-full min-h-[500px]">
              <TripDayView
                selectedDate={selectedDate}
                trips={tripsForSelectedDate}
                clients={clients}
                teams={teams}
                vehicles={vehicles}
                onAddTrip={handleAddTrip}
                onEditTrip={handleEditTrip}
                onDeleteTrip={handleDeleteClick}
              />
            </CardContent>
          </Card>
        </div>
      ) : viewMode === 'map' ? (
        <TripMap
          trips={filteredTrips}
          clients={clients}
          teams={teams}
          vehicles={vehicles}
          onEditTrip={handleEditTrip}
          onDeleteTrip={handleDeleteClick}
        />
      ) : (
        <TripListView
          trips={filteredTrips}
          clients={clients}
          teams={teams}
          vehicles={vehicles}
          onEditTrip={handleEditTrip}
          onDeleteTrip={handleDeleteClick}
        />
      )}
      
      {/* Dialog dodawania/edycji */}
      <TripDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        trip={editingTrip}
        selectedDate={selectedDate}
        clients={clients}
        teams={teams}
        vehicles={vehicles}
        equipment={equipment}
        onSave={handleSaveTrip}
      />
      
      {/* Dialog potwierdzenia usunięcia */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Czy na pewno chcesz usunąć ten wyjazd?</AlertDialogTitle>
            <AlertDialogDescription>
              Ta akcja jest nieodwracalna. Wyjazd zostanie trwale usunięty z systemu.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Anuluj</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Usuń
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
