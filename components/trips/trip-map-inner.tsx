"use client"

import { useMemo } from 'react'
import type { Trip, Client, Team, Vehicle } from '@/lib/types'
import { tripStatusConfig } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Users, Car, Calendar } from 'lucide-react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface TripMapInnerProps {
  trips: Trip[]
  clients: Client[]
  teams: Team[]
  vehicles: Vehicle[]
}

export function TripMapInner({ 
  trips, 
  clients, 
  teams, 
  vehicles,
}: TripMapInnerProps) {
  // Filtruj tylko zaplanowane i trwające wyjazdy
  const activeTrips = useMemo(() => {
    return trips.filter(trip => 
      trip.status === 'planned' || trip.status === 'in-progress'
    )
  }, [trips])

  // Grupuj wyjazdy po kliencie (lokalizacji)
  const tripsByClient = useMemo(() => {
    const grouped: Record<string, Trip[]> = {}
    for (const trip of activeTrips) {
      if (!grouped[trip.clientId]) {
        grouped[trip.clientId] = []
      }
      grouped[trip.clientId].push(trip)
    }
    return grouped
  }, [activeTrips])

  // Przygotuj dane markerów
  const markers = useMemo(() => {
    return Object.entries(tripsByClient).map(([clientId, clientTrips]) => {
      const client = clients.find(c => c.id === clientId)
      if (!client) return null

      const teamCounts: Record<string, number> = {}
      for (const trip of clientTrips) {
        teamCounts[trip.teamId] = (teamCounts[trip.teamId] || 0) + 1
      }
      const dominantTeamId = Object.entries(teamCounts).sort((a, b) => b[1] - a[1])[0]?.[0]
      const dominantTeam = teams.find(t => t.id === dominantTeamId)
      const markerColor = dominantTeam?.color || '#3b82f6'

      return {
        client,
        trips: clientTrips,
        color: markerColor
      }
    }).filter(Boolean)
  }, [tripsByClient, clients, teams])

  // Filtruj markery z prawidłowymi współrzędnymi
  const validMarkers = useMemo(() => {
    return markers.filter(m => 
      m && 
      typeof m.client.lat === 'number' && 
      typeof m.client.lng === 'number' &&
      !Number.isNaN(m.client.lat) && 
      !Number.isNaN(m.client.lng)
    )
  }, [markers])

  // Domyślne centrum (Polska)
  const defaultCenter: [number, number] = [52.0, 19.0]
  const defaultZoom = 6

  // Oblicz bounds
  const mapProps = useMemo(() => {
    if (validMarkers.length === 0) {
      return { center: defaultCenter, zoom: defaultZoom }
    }
    const lats = validMarkers.map(m => m!.client.lat)
    const lngs = validMarkers.map(m => m!.client.lng)
    const bounds: [[number, number], [number, number]] = [
      [Math.min(...lats) - 0.5, Math.min(...lngs) - 0.5],
      [Math.max(...lats) + 0.5, Math.max(...lngs) + 0.5]
    ]
    return { bounds }
  }, [validMarkers])

  const createIcon = (color: string, count: number) => {
    return L.divIcon({
      html: `
        <div style="
          background-color: ${color};
          width: 36px;
          height: 36px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">
          <span style="
            transform: rotate(45deg);
            color: white;
            font-weight: bold;
            font-size: 14px;
          ">${count}</span>
        </div>
      `,
      className: '',
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -36]
    })
  }

  return (
    <Card className="w-full overflow-hidden">
      <div className="h-[600px] w-full">
        <MapContainer
          {...mapProps}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {validMarkers.map((marker) => {
            if (!marker) return null
            const icon = createIcon(marker.color, marker.trips.length)
            return (
              <Marker
                key={marker.client.id}
                position={[marker.client.lat, marker.client.lng]}
                icon={icon}
              >
                <Popup>
                  <div className="min-w-[280px] max-w-[320px]">
                    <div className="border-b pb-2 mb-2">
                      <h3 className="font-semibold text-sm">{marker.client.name}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {marker.client.address}, {marker.client.city}
                      </p>
                    </div>
                    <div className="space-y-2 max-h-[200px] overflow-y-auto">
                      {marker.trips.slice(0, 5).map(trip => {
                        const team = teams.find(t => t.id === trip.teamId)
                        const vehicle = vehicles.find(v => v.id === trip.vehicleId)
                        const status = tripStatusConfig[trip.status]
                        return (
                          <div key={trip.id} className="text-xs border-b pb-2 last:border-0">
                            <div className="flex justify-between items-center mb-1">
                              <span className="flex items-center gap-1 font-medium">
                                <Calendar className="h-3 w-3" />
                                {trip.date}
                              </span>
                              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                                {status.label}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: team?.color }}
                                />
                                <Users className="h-3 w-3" />
                                {team?.name}
                              </span>
                              <span className="flex items-center gap-1">
                                <Car className="h-3 w-3" />
                                {vehicle?.plateNumber}
                              </span>
                            </div>
                          </div>
                        )
                      })}
                      {marker.trips.length > 5 && (
                        <p className="text-xs text-center text-muted-foreground">
                          + {marker.trips.length - 5} wiecej
                        </p>
                      )}
                    </div>
                  </div>
                </Popup>
              </Marker>
            )
          })}
        </MapContainer>
      </div>
    </Card>
  )
}
