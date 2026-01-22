"use client"

import { useState, useEffect, useCallback } from 'react'
import type { Vehicle } from '@/lib/types'
import { getVehicles } from '@/lib/local-storage'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Car, Truck, Bus, MapPin } from 'lucide-react'

const vehicleTypeConfig: Record<Vehicle['type'], { label: string; icon: typeof Car }> = {
  'car': { label: 'Osobowy', icon: Car },
  'van': { label: 'Van', icon: Bus },
  'truck': { label: 'Ciezarowy', icon: Truck },
}

function getLocationBadgeVariant(location?: string): "default" | "secondary" | "outline" {
  if (!location) return "outline"
  if (location.toLowerCase().includes('baza')) return "default"
  if (location.toLowerCase().includes('klient')) return "secondary"
  return "outline"
}

export function VehicleTable() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])

  const loadData = useCallback(() => {
    const loadedVehicles = getVehicles()
    setVehicles(loadedVehicles)
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-medium">Flota pojazdow</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">Typ</TableHead>
              <TableHead>Marka</TableHead>
              <TableHead>Model</TableHead>
              <TableHead>Nr rejestracyjny</TableHead>
              <TableHead>Obecna lokalizacja</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  Brak pojazdow w systemie
                </TableCell>
              </TableRow>
            ) : (
              vehicles.map((vehicle) => {
                const typeConfig = vehicleTypeConfig[vehicle.type]
                const TypeIcon = typeConfig.icon
                
                return (
                  <TableRow key={vehicle.id}>
                    <TableCell>
                      <div className="flex items-center justify-center">
                        <TypeIcon className="h-5 w-5 text-muted-foreground" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{vehicle.brand}</TableCell>
                    <TableCell>{vehicle.model}</TableCell>
                    <TableCell>
                      <code className="text-sm bg-muted px-2 py-1 rounded">
                        {vehicle.plateNumber}
                      </code>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getLocationBadgeVariant(vehicle.currentLocation)} className="gap-1">
                        <MapPin className="h-3 w-3" />
                        {vehicle.currentLocation || 'Nieznana'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
