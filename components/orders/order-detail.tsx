"use client"

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import type { Order, OrderStatus, OrderEvent, OrderRealization } from '@/lib/types'
import { orderStatusConfig, orderStatusFlow, productTypes } from '@/lib/types'
import { OrderTimeline } from './order-timeline'
import { OrderRealizationCard } from './order-realization'
import { RealizationDialog } from './realization-dialog'
import { OrderTripsWidget } from './order-trips-widget'
import { getOrderById, saveOrder } from '@/lib/local-storage'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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
  ArrowLeft, 
  Archive, 
  ChevronDown, 
  Pencil, 
  X, 
  Check,
  Calendar,
  User,
  FileText,
  Package,
  Hash,
  MapPin,
  AlertCircle,
  Phone,
  Mail,
  Paperclip,
  Clock
} from 'lucide-react'

interface OrderDetailProps {
  orderId: string
}

export function OrderDetail({ orderId }: OrderDetailProps) {
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedOrder, setEditedOrder] = useState<Order | null>(null)
  const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
  const [realizationDialogOpen, setRealizationDialogOpen] = useState(false)

  const loadOrder = useCallback(() => {
    const data = getOrderById(orderId)
    if (data) {
      setOrder(data)
      setEditedOrder(data)
    }
  }, [orderId])

  useEffect(() => {
    loadOrder()
  }, [loadOrder])

  const handleStatusChange = (newStatus: OrderStatus) => {
    if (!order) return
    const oldStatus = order.status
    const newEvent: OrderEvent = {
      id: `event-${Date.now()}`,
      type: 'status_changed',
      description: `Status zmieniony z "${orderStatusConfig[oldStatus].label}" na "${orderStatusConfig[newStatus].label}"`,
      timestamp: new Date().toISOString(),
      metadata: { oldStatus, newStatus }
    }
    const events = order.events || []
    const updated = { ...order, status: newStatus, events: [...events, newEvent] }
    saveOrder(updated)
    setOrder(updated)
    setEditedOrder(updated)
  }

  const handleArchive = () => {
    if (!order) return
    const newEvent: OrderEvent = {
      id: `event-${Date.now()}`,
      type: 'status_changed',
      description: 'Zlecenie zostalo zarchiwizowane',
      timestamp: new Date().toISOString()
    }
    const events = order.events || []
    const updated = { ...order, status: 'archived' as OrderStatus, events: [...events, newEvent] }
    saveOrder(updated)
    setOrder(updated)
    setEditedOrder(updated)
    setArchiveDialogOpen(false)
  }

  const addEvent = useCallback((
    type: OrderEvent['type'], 
    description: string, 
    metadata?: Record<string, unknown>
  ) => {
    if (!order) return
    const newEvent: OrderEvent = {
      id: `event-${Date.now()}`,
      type,
      description,
      timestamp: new Date().toISOString(),
      metadata
    }
    const events = order.events || []
    const updated = { ...order, events: [...events, newEvent] }
    saveOrder(updated)
    setOrder(updated)
    setEditedOrder(updated)
  }, [order])

  const handleSaveEdit = () => {
    if (!editedOrder) return
    saveOrder(editedOrder)
    setOrder(editedOrder)
    addEvent('edited', 'Zlecenie zostalo zaktualizowane')
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditedOrder(order)
    setIsEditing(false)
  }

  const handleManageRealization = () => {
    setRealizationDialogOpen(true)
  }

  const handleSaveRealization = (realization: OrderRealization) => {
    if (!order) return
    const newEvent: OrderEvent = {
      id: `event-${Date.now()}`,
      type: 'realization_updated',
      description: realization.type 
        ? `Realizacja zaktualizowana: ${realization.type === 'warranty' ? 'Reklamacja' : 'Prace dodatkowe'}, koszt: ${realization.estimatedCost?.toLocaleString('pl-PL', { style: 'currency', currency: 'PLN' }) || '0 zl'}`
        : 'Dane realizacji zostaly zaktualizowane',
      timestamp: new Date().toISOString(),
      metadata: { realization }
    }
    const events = order.events || []
    const updated = { ...order, realization, events: [...events, newEvent] }
    saveOrder(updated)
    setOrder(updated)
    setEditedOrder(updated)
  }

  if (!order) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Ladowanie zlecenia...</p>
      </div>
    )
  }

  const statusConfig = orderStatusConfig[order.status]

  return (
    <div className="space-y-6">
      {/* Górna belka */}
      <div className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={() => router.push('/zlecenia')}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
              Powrót do listy
        </Button>

        <div className="flex items-center gap-3">
          {/* Dropdown zmiany statusu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Badge className={`${statusConfig.bgColor} ${statusConfig.color} border-0`}>
                  {statusConfig.label}
                </Badge>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {orderStatusFlow.map((status) => {
                const config = orderStatusConfig[status]
                return (
                  <DropdownMenuItem
                    key={status}
                    onClick={() => handleStatusChange(status)}
                    className="gap-2"
                  >
                    <Badge className={`${config.bgColor} ${config.color} border-0 text-xs`}>
                      {config.label}
                    </Badge>
                    {order.status === status && <Check className="h-4 w-4 ml-auto" />}
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Przycisk archiwizuj */}
          <Button 
            variant="outline" 
            onClick={() => setArchiveDialogOpen(true)}
            className="gap-2 bg-transparent"
            disabled={order.status === 'archived'}
          >
            <Archive className="h-4 w-4" />
            Archiwizuj
          </Button>
        </div>
      </div>

      {/* Karta z danymi */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div>
            <CardTitle className="text-xl">Zlecenie {order.id.slice(0, 13)}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Utworzono: {new Date(order.createdAt).toLocaleString('pl-PL')}
            </p>
          </div>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)} className="gap-2">
              <Pencil className="h-4 w-4" />
              Edytuj
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleCancelEdit} className="gap-2 bg-transparent">
                <X className="h-4 w-4" />
                Anuluj
              </Button>
              <Button onClick={handleSaveEdit} className="gap-2">
                <Check className="h-4 w-4" />
                Zapisz
              </Button>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <EditForm order={editedOrder!} onChange={setEditedOrder} />
          ) : (
            <ViewMode order={order} />
          )}
        </CardContent>
      </Card>

      {/* Sekcja Timeline + Realizacja */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline - lewa strona (2/3) */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Historia zlecenia
            </CardTitle>
          </CardHeader>
          <CardContent>
            <OrderTimeline events={order.events || []} />
          </CardContent>
        </Card>

        {/* Realizacja + Wyjazdy - prawa strona (1/3) */}
        <div className="lg:col-span-1 space-y-6">
          <OrderRealizationCard 
            realization={order.realization} 
            onManage={handleManageRealization} 
          />
          <OrderTripsWidget 
            order={order} 
            onTripAdded={() => loadOrder()}
          />
        </div>
      </div>

      {/* Dialog archiwizacji */}
      <AlertDialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archiwizować zlecenie?</AlertDialogTitle>
            <AlertDialogDescription>
              Zlecenie zostanie przeniesione do archiwum. Mozesz je pozniej przywrocic zmieniajac status.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Anuluj</AlertDialogCancel>
            <AlertDialogAction onClick={handleArchive}>
              Archiwizuj
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Dialog realizacji */}
      <RealizationDialog
        open={realizationDialogOpen}
        onOpenChange={setRealizationDialogOpen}
        realization={order.realization}
        onSave={handleSaveRealization}
      />
    </div>
  )
}

// Komponent widoku danych (read-only)
function ViewMode({ order }: { order: Order }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Lewa kolumna */}
      <div className="space-y-4">
        <InfoRow icon={Calendar} label="Data zgloszenia" value={order.reportDate} />
        <InfoRow icon={User} label="Klient" value={order.clientName} />
        <InfoRow icon={FileText} label="Symbol zamowienia" value={order.orderSymbol} />
        <InfoRow icon={Package} label="Nazwa wyrobu" value={order.productType} />
        <InfoRow icon={Hash} label="Nr fabryczny" value={order.serialNumber} />
      </div>

      {/* Prawa kolumna */}
      <div className="space-y-4">
        <InfoRow icon={MapPin} label="Miejsce instalacji" value={order.installationAddress} />
        <InfoRow icon={Phone} label="Telefon kontaktowy" value={order.contactPhone} />
        <InfoRow icon={Mail} label="E-mail kontaktowy" value={order.contactEmail} />
        <InfoRow 
          icon={Paperclip} 
          label="Zalaczniki" 
          value={order.attachments.length > 0 ? order.attachments.join(', ') : 'Brak zalacznikow'} 
        />
      </div>

      {/* Opis wady - pełna szerokość */}
      <div className="md:col-span-2 space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <AlertCircle className="h-4 w-4" />
          <span>Opis wady</span>
        </div>
        <div className="p-4 bg-muted/50 rounded-lg">
          <p className="text-sm whitespace-pre-wrap">{order.defectDescription}</p>
        </div>
      </div>
    </div>
  )
}

// Komponent wiersza informacji
function InfoRow({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </div>
      <p className="text-sm font-medium pl-6">{value || '-'}</p>
    </div>
  )
}

// Komponent formularza edycji
function EditForm({ order, onChange }: { order: Order; onChange: (order: Order) => void }) {
  const updateField = <K extends keyof Order>(field: K, value: Order[K]) => {
    onChange({ ...order, [field]: value })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Lewa kolumna */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="reportDate">Data zgloszenia</Label>
          <Input
            id="reportDate"
            type="date"
            value={order.reportDate}
            onChange={(e) => updateField('reportDate', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="clientName">Klient</Label>
          <Input
            id="clientName"
            value={order.clientName}
            onChange={(e) => updateField('clientName', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="orderSymbol">Symbol zamowienia</Label>
          <Input
            id="orderSymbol"
            value={order.orderSymbol}
            onChange={(e) => updateField('orderSymbol', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="productType">Nazwa wyrobu</Label>
          <Select
            value={order.productType}
            onValueChange={(value) => updateField('productType', value as typeof order.productType)}
          >
            <SelectTrigger id="productType">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {productTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="serialNumber">Nr fabryczny</Label>
          <Input
            id="serialNumber"
            value={order.serialNumber}
            onChange={(e) => updateField('serialNumber', e.target.value)}
          />
        </div>
      </div>

      {/* Prawa kolumna */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="installationAddress">Miejsce instalacji</Label>
          <Input
            id="installationAddress"
            value={order.installationAddress}
            onChange={(e) => updateField('installationAddress', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactPhone">Telefon kontaktowy</Label>
          <Input
            id="contactPhone"
            type="tel"
            value={order.contactPhone}
            onChange={(e) => updateField('contactPhone', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactEmail">E-mail kontaktowy</Label>
          <Input
            id="contactEmail"
            type="email"
            value={order.contactEmail}
            onChange={(e) => updateField('contactEmail', e.target.value)}
          />
        </div>
      </div>

      {/* Opis wady - pełna szerokość */}
      <div className="md:col-span-2 space-y-2">
        <Label htmlFor="defectDescription">Opis wady</Label>
        <Textarea
          id="defectDescription"
          value={order.defectDescription}
          onChange={(e) => updateField('defectDescription', e.target.value)}
          rows={5}
        />
      </div>
    </div>
  )
}
