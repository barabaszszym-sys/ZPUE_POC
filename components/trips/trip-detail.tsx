"use client"

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import type { Trip, Client, Team, Vehicle, Equipment, TripStatus, TripEvent, TripTask, TripAttachment, Order } from '@/lib/types'
import { tripStatusConfig, orderStatusConfig } from '@/lib/types'
import { getTrips, getClients, getTeams, getVehicles, getEquipment, saveTrip, getOrderById } from '@/lib/local-storage'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Car,
  Wrench,
  FileText,
  CheckSquare,
  Paperclip,
  History,
  ClipboardList,
  ExternalLink,
} from 'lucide-react'
import { TripTimeline } from './trip-timeline'
import { TripTasks } from './trip-tasks'
import { TripAttachments } from './trip-attachments'

interface TripDetailProps {
  tripId: string
}

export function TripDetail({ tripId }: TripDetailProps) {
  const router = useRouter()
  const [trip, setTrip] = useState<Trip | null>(null)
  const [client, setClient] = useState<Client | null>(null)
  const [team, setTeam] = useState<Team | null>(null)
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [equipmentList, setEquipmentList] = useState<Equipment[]>([])

  const loadTrip = useCallback(() => {
    const trips = getTrips()
    const found = trips.find(t => t.id === tripId)
    if (found) {
      setTrip(found)
      
      const clients = getClients()
      const teams = getTeams()
      const vehicles = getVehicles()
      const equipment = getEquipment()
      
      setClient(clients.find(c => c.id === found.clientId) || null)
      setTeam(teams.find(t => t.id === found.teamId) || null)
      setVehicle(vehicles.find(v => v.id === found.vehicleId) || null)
      setEquipmentList(equipment.filter(e => found.equipmentIds.includes(e.id)))
    }
  }, [tripId])

  useEffect(() => {
    loadTrip()
  }, [loadTrip])

  const addEvent = useCallback((type: TripEvent['type'], description: string, metadata?: Record<string, unknown>) => {
    if (!trip) return
    const newEvent: TripEvent = {
      id: `event-${Date.now()}`,
      type,
      description,
      timestamp: new Date().toISOString(),
      metadata
    }
    const events = trip.events || []
    const updated = { ...trip, events: [...events, newEvent] }
    saveTrip(updated)
    setTrip(updated)
  }, [trip])

  const handleStatusChange = (newStatus: TripStatus) => {
    if (!trip) return
    const oldStatus = trip.status
    addEvent('status_changed', `Status zmieniony z "${tripStatusConfig[oldStatus].label}" na "${tripStatusConfig[newStatus].label}"`, { oldStatus, newStatus })
    const updated = { ...trip, status: newStatus }
    saveTrip(updated)
    setTrip(updated)
  }

  const handleTasksChange = (tasks: TripTask[]) => {
    if (!trip) return
    const updated = { ...trip, tasks }
    saveTrip(updated)
    setTrip(updated)
  }

  const handleAttachmentsChange = (attachments: TripAttachment[]) => {
    if (!trip) return
    const updated = { ...trip, attachments }
    saveTrip(updated)
    setTrip(updated)
  }

  if (!trip) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Ladowanie...</p>
      </div>
    )
  }

  const statusConfig = tripStatusConfig[trip.status]

  return (
    <div className="space-y-6">
      {/* Gorny pasek */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => router.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Powrot
        </Button>
        
        <div className="flex items-center gap-3">
          <Select value={trip.status} onValueChange={(v) => handleStatusChange(v as TripStatus)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(tripStatusConfig).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${config.bgColor}`} />
                    {config.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Metryka wyjazdu */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <CardTitle className="text-xl">{client?.name || 'Nieznany klient'}</CardTitle>
                <Badge className={`${statusConfig.bgColor} ${statusConfig.color} border-0`}>
                  {statusConfig.label}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground font-mono">{trip.id}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Data i czas */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Data wyjazdu</p>
                  <p className="font-medium">{trip.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Clock className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Godziny</p>
                  <p className="font-medium">{trip.startTime}{trip.endTime ? ` - ${trip.endTime}` : ''}</p>
                </div>
              </div>
            </div>

            {/* Lokalizacja */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Adres</p>
                  <p className="font-medium">{client?.address || '-'}</p>
                  <p className="text-sm text-muted-foreground">{client?.postalCode} {client?.city}</p>
                </div>
              </div>
            </div>

            {/* Ekipa i pojazd */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${team?.color}20` }}>
                  <Users className="h-4 w-4" style={{ color: team?.color }} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Ekipa</p>
                  <p className="font-medium" style={{ color: team?.color }}>{team?.name || '-'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Car className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Pojazd</p>
                  <p className="font-medium">{vehicle ? `${vehicle.brand} ${vehicle.model}` : '-'}</p>
                  <p className="text-sm text-muted-foreground">{vehicle?.plateNumber}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sprzet */}
          {equipmentList.length > 0 && (
            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center gap-2 mb-3">
                <Wrench className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Sprzet dodatkowy</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {equipmentList.map(eq => (
                  <Badge key={eq.id} variant="secondary">{eq.name}</Badge>
                ))}
              </div>
            </div>
          )}

          {/* Notatki */}
          {trip.notes && (
            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Notatki</span>
              </div>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{trip.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Taby: Timeline, Zadania, Zalaczniki */}
      <Tabs defaultValue="timeline" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="timeline" className="gap-2">
            <History className="h-4 w-4" />
            Timeline
          </TabsTrigger>
          <TabsTrigger value="tasks" className="gap-2">
            <CheckSquare className="h-4 w-4" />
            Zadania
            {(trip.tasks?.length || 0) > 0 && (
              <Badge variant="secondary" className="ml-1 h-5 px-1.5">
                {trip.tasks?.filter(t => !t.completed).length || 0}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="attachments" className="gap-2">
            <Paperclip className="h-4 w-4" />
            Zalaczniki
            {(trip.attachments?.length || 0) > 0 && (
              <Badge variant="secondary" className="ml-1 h-5 px-1.5">
                {trip.attachments?.length || 0}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="timeline" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Historia wyjazdu</CardTitle>
            </CardHeader>
            <CardContent>
              <TripTimeline events={trip.events || []} />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="tasks" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Lista zadan</CardTitle>
            </CardHeader>
            <CardContent>
              <TripTasks 
                tasks={trip.tasks || []} 
                onChange={handleTasksChange}
                onAddEvent={(desc) => addEvent('task_added', desc)}
                onCompleteEvent={(desc) => addEvent('task_completed', desc)}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="attachments" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Zalaczniki</CardTitle>
            </CardHeader>
            <CardContent>
              <TripAttachments 
                attachments={trip.attachments || []} 
                onChange={handleAttachmentsChange}
                onAddEvent={(desc) => addEvent('attachment_added', desc)}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
