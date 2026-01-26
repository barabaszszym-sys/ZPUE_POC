"use client"

import { useState } from "react"
import { mockOrders, mockTrips, mockTeams, mockVehicles, mockEquipment } from "@/lib/mock-data"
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
  AlertCircle,
  CheckSquare,
  Camera,
  Construction
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

interface MobileOrderDetailProps {
  orderId: string
  teamId: string
  onBack?: () => void
}

// Przykladowe zadania do realizacji
const defaultTasks = [
  { id: "task-1", label: "Dotarcie na miejsce", completed: false },
  { id: "task-2", label: "Kontakt z klientem", completed: false },
  { id: "task-3", label: "Diagnoza usterki", completed: false },
  { id: "task-4", label: "Naprawa/wymiana elementow", completed: false },
  { id: "task-5", label: "Testy funkcjonalne", completed: false },
  { id: "task-6", label: "Dokumentacja fotograficzna", completed: false },
  { id: "task-7", label: "Podpis klienta", completed: false },
]

export function MobileOrderDetail({ orderId, teamId, onBack }: MobileOrderDetailProps) {
  const [tasks, setTasks] = useState(defaultTasks)
  const [activeTab, setActiveTab] = useState("details")

  const order = mockOrders.find(o => o.id === orderId)
  const team = mockTeams.find(t => t.id === teamId)
  const trip = mockTrips.find(t => t.orderId === orderId && t.teamId === teamId)
  const vehicle = trip ? mockVehicles.find(v => v.id === trip.vehicleId) : null
  const equipment = trip ? mockEquipment.filter(e => trip.equipmentIds.includes(e.id)) : []

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ))
  }

  const completedCount = tasks.filter(t => t.completed).length

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 p-6 bg-white">
        <AlertCircle className="h-12 w-12 text-zinc-400" />
        <p className="text-zinc-500">Zlecenie nie zostalo znalezione</p>
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Powrot do listy
        </Button>
      </div>
    )
  }

  const statusConfig = orderStatusConfig[order.status]

  return (
    <div className="flex flex-col h-full bg-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white px-4 pb-3 pt-14">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="h-9 w-9 text-zinc-700" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold text-zinc-900 truncate">
                {order.orderSymbol}
              </h1>
              <Badge 
                variant="secondary" 
                className={cn("text-xs flex-shrink-0", statusConfig.bgColor, statusConfig.color)}
              >
                {statusConfig.label}
              </Badge>
            </div>
            <p className="text-xs text-zinc-500 truncate">{order.clientName}</p>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="grid w-full grid-cols-3 rounded-none border-b border-zinc-200 bg-white h-12 p-0">
          <TabsTrigger 
            value="details" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 text-zinc-600"
          >
            Szczegoly
          </TabsTrigger>
          <TabsTrigger 
            value="realization"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 text-zinc-600"
          >
            Realizacja
          </TabsTrigger>
          <TabsTrigger 
            value="documentation"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 text-zinc-600"
          >
            Dokumentacja
          </TabsTrigger>
        </TabsList>

        {/* Tab: Szczegoly */}
        <TabsContent value="details" className="flex-1 overflow-auto p-4 pb-24 space-y-4 mt-0">
          {/* Produkt */}
          <Card className="bg-white border-zinc-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                <Wrench className="h-4 w-4 text-zinc-500" />
                Informacje o produkcie
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-xs text-zinc-500">Typ wyrobu</p>
                <p className="text-sm font-medium text-zinc-900">{order.productType}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Numer seryjny</p>
                <p className="text-sm font-mono text-zinc-900">{order.serialNumber}</p>
              </div>
            </CardContent>
          </Card>

          {/* Lokalizacja */}
          <Card className="bg-white border-zinc-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                <MapPin className="h-4 w-4 text-zinc-500" />
                Lokalizacja
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-700">{order.installationAddress}</p>
            </CardContent>
          </Card>

          {/* Opis usterki */}
          <Card className="bg-white border-zinc-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                <AlertCircle className="h-4 w-4 text-zinc-500" />
                Opis usterki
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-700">{order.defectDescription}</p>
            </CardContent>
          </Card>

          {/* Kontakt */}
          <Card className="bg-white border-zinc-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                <Phone className="h-4 w-4 text-zinc-500" />
                Kontakt
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <a 
                href={`tel:${order.contactPhone}`}
                className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
              >
                <Phone className="h-4 w-4" />
                {order.contactPhone}
              </a>
              <a 
                href={`mailto:${order.contactEmail}`}
                className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
              >
                <Mail className="h-4 w-4" />
                {order.contactEmail}
              </a>
            </CardContent>
          </Card>

          {/* Wyjazd */}
          {trip && (
            <Card className="bg-white border-zinc-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                  <Calendar className="h-4 w-4 text-zinc-500" />
                  Zaplanowany wyjazd
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-zinc-500" />
                    <span className="text-sm text-zinc-700">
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
                  <Clock className="h-4 w-4 text-zinc-500" />
                  <span className="text-sm text-zinc-700">
                    {trip.startTime}
                    {trip.endTime && ` - ${trip.endTime}`}
                  </span>
                </div>

                {vehicle && (
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-zinc-500" />
                    <span className="text-sm text-zinc-700">
                      {vehicle.brand} {vehicle.model} ({vehicle.plateNumber})
                    </span>
                  </div>
                )}

                {equipment.length > 0 && (
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Sprzet:</p>
                    <div className="flex flex-wrap gap-1">
                      {equipment.map(eq => (
                        <Badge key={eq.id} variant="outline" className="text-xs border-zinc-300 text-zinc-700">
                          {eq.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Realizacja - dane */}
          {order.realization && (
            <Card className="bg-white border-zinc-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                  <FileText className="h-4 w-4 text-zinc-500" />
                  Dane realizacji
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
                    <p className="text-xs text-zinc-500">Zakres prac</p>
                    <p className="text-sm text-zinc-700">{order.realization.workScope}</p>
                  </div>
                )}

                {order.realization.costs.length > 0 && (
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Koszty</p>
                    <div className="space-y-1">
                      {order.realization.costs.map(cost => (
                        <div key={cost.id} className="flex justify-between text-sm text-zinc-700">
                          <span>{cost.name}</span>
                          <span className="font-medium">{cost.price.toLocaleString('pl-PL')} PLN</span>
                        </div>
                      ))}
                      {order.realization.estimatedCost && (
                        <div className="flex justify-between text-sm font-semibold pt-1 border-t border-zinc-200 text-zinc-900">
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
        </TabsContent>

        {/* Tab: Realizacja */}
        <TabsContent value="realization" className="flex-1 overflow-auto p-4 pb-24 space-y-4 mt-0">
          <Card className="bg-white border-zinc-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                <CheckSquare className="h-4 w-4 text-zinc-500" />
                Lista zadan ({completedCount}/{tasks.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div 
                    key={task.id} 
                    className="flex items-center gap-3 p-3 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 transition-colors"
                  >
                    <Checkbox
                      id={task.id}
                      checked={task.completed}
                      onCheckedChange={() => toggleTask(task.id)}
                      className="h-5 w-5"
                    />
                    <label 
                      htmlFor={task.id}
                      className={cn(
                        "text-sm flex-1 cursor-pointer",
                        task.completed ? "text-zinc-400 line-through" : "text-zinc-700"
                      )}
                    >
                      {task.label}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card className="bg-white border-zinc-200">
            <CardContent className="pt-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Postep realizacji</span>
                  <span className="font-medium text-zinc-900">
                    {Math.round((completedCount / tasks.length) * 100)}%
                  </span>
                </div>
                <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-300"
                    style={{ width: `${(completedCount / tasks.length) * 100}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: Dokumentacja */}
        <TabsContent value="documentation" className="flex-1 overflow-auto p-4 pb-24 space-y-4 mt-0">
          <Card className="bg-white border-zinc-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                <FileText className="h-4 w-4 text-zinc-500" />
                Protokol odbioru prac
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="h-16 w-16 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                  <Construction className="h-8 w-8 text-amber-600" />
                </div>
                <p className="text-sm font-medium text-zinc-900 mb-1">TBD - W przygotowaniu</p>
                <p className="text-xs text-zinc-500 max-w-[200px]">
                  Formularz odbioru prac przez klienta z miejscem na podpis
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-zinc-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-zinc-900">
                <Camera className="h-4 w-4 text-zinc-500" />
                Dokumentacja fotograficzna
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="h-16 w-16 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                  <Construction className="h-8 w-8 text-amber-600" />
                </div>
                <p className="text-sm font-medium text-zinc-900 mb-1">TBD - W przygotowaniu</p>
                <p className="text-xs text-zinc-500 max-w-[200px]">
                  Mozliwosc dodania zdjec z realizacji
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Bottom Bar */}
      <div className="sticky bottom-0 z-10 border-t border-zinc-200 bg-white px-4 py-3 pb-8">
        <Button 
          className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-medium text-base"
          onClick={() => {
            // TODO: Implement order completion logic
            alert('Funkcja zakonczenia zlecenia zostanie zaimplementowana')
          }}
        >
          Zakoncz zlecenie
        </Button>
      </div>
    </div>
  )
}
