"use client"

import { useState, useEffect, useCallback } from 'react'
import type { Team, Trip, Client, Vehicle } from '@/lib/types'
import { tripStatusConfig } from '@/lib/types'
import { getTeams, getTrips, getClients, getVehicles } from '@/lib/local-storage'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Users, Phone, ChevronRight, Calendar, MapPin, Car, Clock } from 'lucide-react'

export function TeamList() {
  const [teams, setTeams] = useState<Team[]>([])
  const [trips, setTrips] = useState<Trip[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const loadData = useCallback(() => {
    setTeams(getTeams())
    setTrips(getTrips())
    setClients(getClients())
    setVehicles(getVehicles())
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleTeamClick = (team: Team) => {
    setSelectedTeam(team)
    setSheetOpen(true)
  }

  const getTeamTrips = (teamId: string) => {
    return trips
      .filter(t => t.teamId === teamId)
      .sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime))
  }

  const getTeamStats = (teamId: string) => {
    const teamTrips = trips.filter(t => t.teamId === teamId)
    return {
      total: teamTrips.length,
      completed: teamTrips.filter(t => t.status === 'completed').length,
      planned: teamTrips.filter(t => t.status === 'planned').length,
      inProgress: teamTrips.filter(t => t.status === 'in-progress').length,
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map(team => {
          const stats = getTeamStats(team.id)
          return (
            <Card 
              key={team.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleTeamClick(team)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: team.color }}
                    />
                    <CardTitle className="text-lg">{team.name}</CardTitle>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    Czlonkowie ({team.members.length})
                  </p>
                  <div className="space-y-1">
                    {team.members.map(member => (
                      <div key={member.id} className="flex items-center justify-between text-sm">
                        <span>{member.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {member.role}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="pt-3 border-t">
                  <p className="text-sm text-muted-foreground mb-2">Statystyki wyjazdow</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Wszystkie:</span>
                      <span className="font-medium">{stats.total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Zakonczone:</span>
                      <span className="font-medium text-green-600">{stats.completed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Zaplanowane:</span>
                      <span className="font-medium text-blue-600">{stats.planned}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">W trakcie:</span>
                      <span className="font-medium text-amber-600">{stats.inProgress}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Panel szczegółów ekipy */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          {selectedTeam && (
            <>
              <SheetHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-5 h-5 rounded-full" 
                    style={{ backgroundColor: selectedTeam.color }}
                  />
                  <SheetTitle>{selectedTeam.name}</SheetTitle>
                </div>
                <SheetDescription>
                  Szczegoly ekipy i historia wyjazdow
                </SheetDescription>
              </SheetHeader>

              <Tabs defaultValue="members" className="mt-4">
                <TabsList className="w-full">
                  <TabsTrigger value="members" className="flex-1">Czlonkowie</TabsTrigger>
                  <TabsTrigger value="history" className="flex-1">Historia wyjazdow</TabsTrigger>
                </TabsList>
                
                <TabsContent value="members" className="mt-4">
                  <div className="space-y-3">
                    {selectedTeam.members.map(member => (
                      <Card key={member.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{member.name}</p>
                              <Badge variant="outline" className="mt-1">
                                {member.role}
                              </Badge>
                            </div>
                            <a 
                              href={`tel:${member.phone}`}
                              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                              onClick={e => e.stopPropagation()}
                            >
                              <Phone className="h-4 w-4" />
                              {member.phone}
                            </a>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="history" className="mt-4">
                  <div className="space-y-3">
                    {getTeamTrips(selectedTeam.id).length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">
                        Brak historii wyjazdow
                      </p>
                    ) : (
                      getTeamTrips(selectedTeam.id).map(trip => {
                        const client = clients.find(c => c.id === trip.clientId)
                        const vehicle = vehicles.find(v => v.id === trip.vehicleId)
                        const statusConfig = tripStatusConfig[trip.status]
                        
                        return (
                          <Card key={trip.id}>
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-4 w-4 text-muted-foreground" />
                                  <span className="font-medium">{trip.date}</span>
                                  <span className="text-muted-foreground">
                                    <Clock className="h-3 w-3 inline mr-1" />
                                    {trip.startTime}
                                  </span>
                                </div>
                                <Badge 
                                  variant="secondary"
                                  className={`${statusConfig.bgColor} ${statusConfig.color}`}
                                >
                                  {statusConfig.label}
                                </Badge>
                              </div>
                              
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <MapPin className="h-4 w-4" />
                                  <span className="font-medium text-foreground">{client?.name}</span>
                                </div>
                                <p className="text-muted-foreground pl-6">
                                  {client?.address}, {client?.city}
                                </p>
                                <div className="flex items-center gap-2 text-muted-foreground pl-6">
                                  <Car className="h-3 w-3" />
                                  {vehicle?.name} ({vehicle?.plateNumber})
                                </div>
                              </div>
                              
                              {trip.notes && (
                                <p className="mt-2 text-sm text-muted-foreground border-t pt-2">
                                  {trip.notes}
                                </p>
                              )}
                            </CardContent>
                          </Card>
                        )
                      })
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}
