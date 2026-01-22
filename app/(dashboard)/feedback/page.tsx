"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import type { Trip, Client, Team } from '@/lib/types'
import { tripStatusConfig } from '@/lib/types'
import { getTrips, getClients, getTeams } from '@/lib/local-storage'
import { DashboardHeader } from '@/components/dashboard-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin, Users, MessageSquare } from 'lucide-react'

export default function FeedbackPage() {
  const router = useRouter()
  const [trips, setTrips] = useState<Trip[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [teams, setTeams] = useState<Team[]>([])

  useEffect(() => {
    setTrips(getTrips())
    setClients(getClients())
    setTeams(getTeams())
  }, [])

  // Filter completed trips (most relevant for feedback)
  const completedTrips = trips
    .filter(t => t.status === 'completed' || t.status === 'in-progress')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10)

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Feedback"
        description="Zbieranie feedbacku od ekip serwisowych"
      />
      <div className="flex-1 p-6">
        <Card>
          <CardHeader>
            <CardTitle>Wybierz wyjazd do oceny</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {completedTrips.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Brak wyjazdow do oceny. Wyjazdy pojawia sie tutaj po ich zakonczeniu.
                </p>
              ) : (
                completedTrips.map(trip => {
                  const client = clients.find(c => c.id === trip.clientId)
                  const team = teams.find(t => t.id === trip.teamId)
                  const status = tripStatusConfig[trip.status]

                  return (
                    <div
                      key={trip.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-medium">{client?.name || 'Nieznany klient'}</span>
                          <Badge 
                            variant="secondary"
                            className={`${status.bgColor} ${status.color}`}
                          >
                            {status.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {trip.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {client?.city || '-'}
                          </span>
                          <span className="flex items-center gap-1">
                            <span 
                              className="w-2 h-2 rounded-full" 
                              style={{ backgroundColor: team?.color }}
                            />
                            <Users className="h-3 w-3" />
                            {team?.name || '-'}
                          </span>
                        </div>
                      </div>
                      <Button 
                        onClick={() => router.push(`/feedback/${trip.id}`)}
                        className="gap-2"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Dodaj feedback
                      </Button>
                    </div>
                  )
                })
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
