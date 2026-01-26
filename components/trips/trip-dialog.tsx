"use client"

import React from "react"

import { useState, useEffect } from 'react'
import type { Trip, Client, Team, Vehicle, Equipment, TripStatus, Order } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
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
import { Checkbox } from '@/components/ui/checkbox'
import { format } from 'date-fns'

interface TripDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  trip: Trip | null
  selectedDate: Date
  clients: Client[]
  teams: Team[]
  vehicles: Vehicle[]
  equipment: Equipment[]
  onSave: (trip: Trip) => void
  // Opcjonalnie - tryb zlecenia
  orders?: Order[]
  forOrder?: Order // Jesli ustawione, wyjazd jest dla konkretnego zlecenia
}

export function TripDialog({
  open,
  onOpenChange,
  trip,
  selectedDate,
  clients,
  teams,
  vehicles,
  equipment,
  onSave,
  orders,
  forOrder,
}: TripDialogProps) {
  const [formData, setFormData] = useState({
    clientId: '',
    orderId: '',
    date: format(selectedDate, 'yyyy-MM-dd'),
    startTime: '08:00',
    endTime: '',
    teamId: '',
    vehicleId: '',
    equipmentIds: [] as string[],
    status: 'planned' as TripStatus,
    notes: '',
  })
  
  useEffect(() => {
    if (trip) {
      setFormData({
        clientId: trip.clientId,
        orderId: trip.orderId || '',
        date: trip.date,
        startTime: trip.startTime,
        endTime: trip.endTime || '',
        teamId: trip.teamId,
        vehicleId: trip.vehicleId,
        equipmentIds: trip.equipmentIds,
        status: trip.status,
        notes: trip.notes || '',
      })
    } else {
      // Jesli forOrder, ustaw od razu orderId i clientId
      const defaultClientId = forOrder 
        ? clients.find(c => c.name === forOrder.clientName)?.id || ''
        : ''
      
      setFormData({
        clientId: defaultClientId,
        orderId: forOrder?.id || '',
        date: format(selectedDate, 'yyyy-MM-dd'),
        startTime: '08:00',
        endTime: '',
        teamId: '',
        vehicleId: '',
        equipmentIds: [],
        status: 'planned',
        notes: forOrder ? `Zlecenie: ${forOrder.id}\nWyrob: ${forOrder.productType}\nAdres: ${forOrder.installationAddress}` : '',
      })
    }
  }, [trip, selectedDate, open, forOrder, clients])
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newTrip: Trip = {
      id: trip?.id || `trip-${Date.now()}`,
      clientId: formData.clientId,
      orderId: formData.orderId || undefined,
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime || undefined,
      teamId: formData.teamId,
      vehicleId: formData.vehicleId,
      equipmentIds: formData.equipmentIds,
      status: formData.status,
      notes: formData.notes || undefined,
      createdAt: trip?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    onSave(newTrip)
    onOpenChange(false)
  }
  
  const handleEquipmentToggle = (equipId: string) => {
    setFormData(prev => ({
      ...prev,
      equipmentIds: prev.equipmentIds.includes(equipId)
        ? prev.equipmentIds.filter(id => id !== equipId)
        : [...prev.equipmentIds, equipId]
    }))
  }
  
  const hasClientOrOrder = forOrder || formData.orderId || formData.clientId
  const isValid = hasClientOrOrder && formData.teamId && formData.vehicleId && formData.date && formData.startTime
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {trip ? 'Edytuj wyjazd' : 'Nowy wyjazd'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Pole zlecenie lub klient - zalezne od kontekstu */}
          {forOrder ? (
            // Tryb zlecenia - pokazujemy info o zleceniu (tylko do odczytu)
            <div className="space-y-2">
              <Label>Zlecenie</Label>
              <div className="p-3 bg-muted rounded-md">
                <p className="font-medium text-sm">{forOrder.id.slice(0, 18)}</p>
                <p className="text-sm text-muted-foreground">{forOrder.clientName}</p>
              </div>
            </div>
          ) : orders && orders.length > 0 ? (
            // Tryb z lista zlecen do wyboru
            <div className="space-y-2">
              <Label htmlFor="order">Zlecenie *</Label>
              <Select
                value={formData.orderId}
                onValueChange={(value) => {
                  const selectedOrder = orders.find(o => o.id === value)
                  const clientId = selectedOrder 
                    ? clients.find(c => c.name === selectedOrder.clientName)?.id || ''
                    : ''
                  setFormData(prev => ({ 
                    ...prev, 
                    orderId: value,
                    clientId,
                    notes: selectedOrder 
                      ? `Zlecenie: ${selectedOrder.id}\nWyrob: ${selectedOrder.productType}\nAdres: ${selectedOrder.installationAddress}`
                      : prev.notes
                  }))
                }}
              >
                <SelectTrigger id="order">
                  <SelectValue placeholder="Wybierz zlecenie" />
                </SelectTrigger>
                <SelectContent>
                  {orders.map(order => (
                    <SelectItem key={order.id} value={order.id}>
                      <span className="flex flex-col">
                        <span className="font-mono text-xs">{order.id.slice(0, 12)}...</span>
                        <span className="text-xs text-muted-foreground">{order.clientName}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : (
            // Standardowy tryb - wybor klienta
            <div className="space-y-2">
              <Label htmlFor="client">Klient *</Label>
              <Select
                value={formData.clientId}
                onValueChange={(value) => setFormData(prev => ({ ...prev, clientId: value }))}
              >
                <SelectTrigger id="client">
                  <SelectValue placeholder="Wybierz klienta" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map(client => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Data *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: TripStatus) => setFormData(prev => ({ ...prev, status: value }))}
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planned">Zaplanowany</SelectItem>
                  <SelectItem value="in-progress">W trakcie</SelectItem>
                  <SelectItem value="completed">Zakończony</SelectItem>
                  <SelectItem value="cancelled">Anulowany</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startTime">Godzina rozpoczęcia *</Label>
              <Input
                id="startTime"
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData(prev => ({ ...prev, startTime: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endTime">Godzina zakończenia</Label>
              <Input
                id="endTime"
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData(prev => ({ ...prev, endTime: e.target.value }))}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="team">Ekipa *</Label>
            <Select
              value={formData.teamId}
              onValueChange={(value) => setFormData(prev => ({ ...prev, teamId: value }))}
            >
              <SelectTrigger id="team">
                <SelectValue placeholder="Wybierz ekipę" />
              </SelectTrigger>
              <SelectContent>
                {teams.map(team => (
                  <SelectItem key={team.id} value={team.id}>
                    <span className="flex items-center gap-2">
                      <span 
                        className="w-2 h-2 rounded-full" 
                        style={{ backgroundColor: team.color }}
                      />
                      {team.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="vehicle">Samochód *</Label>
            <Select
              value={formData.vehicleId}
              onValueChange={(value) => setFormData(prev => ({ ...prev, vehicleId: value }))}
            >
              <SelectTrigger id="vehicle">
                <SelectValue placeholder="Wybierz samochód" />
              </SelectTrigger>
              <SelectContent>
                {vehicles.map(vehicle => (
                  <SelectItem key={vehicle.id} value={vehicle.id}>
                    {vehicle.brand} {vehicle.model} ({vehicle.plateNumber})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label>Sprzęt dodatkowy</Label>
            <div className="grid grid-cols-2 gap-2 p-3 border rounded-md max-h-32 overflow-y-auto">
              {equipment.map(equip => (
                <div key={equip.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={equip.id}
                    checked={formData.equipmentIds.includes(equip.id)}
                    onCheckedChange={() => handleEquipmentToggle(equip.id)}
                  />
                  <label
                    htmlFor={equip.id}
                    className="text-sm cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {equip.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="notes">Notatki</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Dodatkowe informacje o wyjeździe..."
              rows={3}
            />
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Anuluj
            </Button>
            <Button type="submit" disabled={!isValid}>
              {trip ? 'Zapisz zmiany' : 'Dodaj wyjazd'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
