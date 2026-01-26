"use client"

import Link from "next/link"
import { mockOrders, mockTrips, mockTeams, mockClients, mockVehicles, mockEquipment } from "@/lib/mock-data"
import { orderStatusConfig, tripStatusConfig, realizationTypeConfig } from "@/lib/types"
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Phone, 
  Mail, 
  Wrench, 
  Car, 
  Clock,
  FileText,
  AlertCircle
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface MobileOrderDetailProps {
  orderId: string
  teamId: string
}

export function MobileOrderDetail({ orderId, teamId }: MobileOrderDetailProps) {
  const order = mockOrders.find(o => o.id === orderId)
  const team = mockTeams.find(t => t.id === teamId)
  const trip = mockTrips.find(t => t.orderId === orderId && t.teamId === teamId)
  const vehicle = trip ? mockVehicles.find(v => v.id === trip.vehicleId) : null
  const equipment = trip ? mockEquipment.filter(e => trip.equipmentIds.includes(e.id)) : []

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 p-6">
        <AlertCircle className="h-12 w-12 text-muted-foreground" />
        <p className="text-muted-foreground">Zlecenie nie zostalo znalezione</p>
        <Link href={`/mobile?teamId=${teamId}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Powrot do listy
          </Button>
        </Link>
      </div>
    )
  }

  const statusConfig = orderStatusConfig[order.status]

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 pb-3 pt-14">
        <div className="flex items-center gap-3">
          <Link href={`/mobile?teamId=${teamId}`}>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold text-foreground truncate">
                {order.orderSymbol}
              </h1>
              <Badge 
                variant="secondary" 
                className={cn("text-xs flex-shrink-0", statusConfig.bgColor, statusConfig.color)}
              >
                {statusConfig.label}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground truncate">{order.clientName}</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* Produkt */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Wrench className="h-4 w-4" />
              Informacje o produkcie
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-xs text-muted-foreground">Typ wyrobu</p>
              <p className="text-sm font-medium">{order.productType}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Numer seryjny</p>
              <p className="text-sm font-mono">{order.serialNumber}</p>
            </div>
          </CardContent>
        </Card>

        {/* Lokalizacja */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Lokalizacja
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{order.installationAddress}</p>
          </CardContent>
        </Card>

        {/* Opis usterki */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Opis usterki
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{order.defectDescription}</p>
          </CardContent>
        </Card>

        {/* Kontakt */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Kontakt
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <a 
              href={`tel:${order.contactPhone}`}
              className="flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <Phone className="h-4 w-4" />
              {order.contactPhone}
            </a>
            <a 
              href={`mailto:${order.contactEmail}`}
              className="flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <Mail className="h-4 w-4" />
              {order.contactEmail}
            </a>
          </CardContent>
        </Card>

        {/* Wyjazd */}
        {trip && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Zaplanowany wyjazd
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {new Date(trip.date).toLocaleDateString('pl-PL', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <Badge 
                  variant="secondary" 
                  className={cn("text-xs", tripStatusConfig[trip.status].bgColor, tripStatusConfig[trip.status].color)}
                >
                  {tripStatusConfig[trip.status].label}
                </Badge>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {trip.startTime}
                  {trip.endTime && ` - ${trip.endTime}`}
                </span>
              </div>

              {vehicle && (
                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {vehicle.brand} {vehicle.model} ({vehicle.plateNumber})
                  </span>
                </div>
              )}

              {equipment.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Sprzet:</p>
                  <div className="flex flex-wrap gap-1">
                    {equipment.map(eq => (
                      <Badge key={eq.id} variant="outline" className="text-xs">
                        {eq.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Realizacja */}
        {order.realization && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Realizacja
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {order.realization.type && (
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="secondary" 
                    className={cn(
                      "text-xs", 
                      realizationTypeConfig[order.realization.type].bgColor, 
                      realizationTypeConfig[order.realization.type].color
                    )}
                  >
                    {realizationTypeConfig[order.realization.type].label}
                  </Badge>
                </div>
              )}
              
              {order.realization.workScope && (
                <div>
                  <p className="text-xs text-muted-foreground">Zakres prac</p>
                  <p className="text-sm">{order.realization.workScope}</p>
                </div>
              )}

              {order.realization.costs.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Koszty</p>
                  <div className="space-y-1">
                    {order.realization.costs.map(cost => (
                      <div key={cost.id} className="flex justify-between text-sm">
                        <span>{cost.name}</span>
                        <span className="font-medium">{cost.price.toLocaleString('pl-PL')} PLN</span>
                      </div>
                    ))}
                    {order.realization.estimatedCost && (
                      <div className="flex justify-between text-sm font-semibold pt-1 border-t border-border">
                        <span>Suma</span>
                        <span>{order.realization.estimatedCost.toLocaleString('pl-PL')} PLN</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
