// Klient
export interface Client {
  id: string
  name: string
  address: string
  city: string
  postalCode: string
  phone: string
  email?: string
  lat: number
  lng: number
}

// Członek ekipy
export interface TeamMember {
  id: string
  name: string
  role: string
  phone: string
}

// Ekipa
export interface Team {
  id: string
  name: string
  members: TeamMember[]
  color: string
}

// Samochód
export interface Vehicle {
  id: string
  brand: string
  model: string
  plateNumber: string
  type: 'van' | 'truck' | 'car'
  currentLocation?: string
}

// Helper - pełna nazwa pojazdu
export function getVehicleName(vehicle: Vehicle): string {
  return `${vehicle.brand} ${vehicle.model}`
}

// Sprzęt
export interface Equipment {
  id: string
  name: string
  category: string
}

// Status wyjazdu
export type TripStatus = 'planned' | 'in-progress' | 'completed' | 'cancelled'

// Wyjazd
export interface Trip {
  id: string
  clientId: string
  date: string // ISO date string
  startTime: string // HH:mm
  endTime?: string // HH:mm
  teamId: string
  vehicleId: string
  equipmentIds: string[]
  status: TripStatus
  notes?: string
  createdAt: string
  updatedAt: string
}

// Status colors mapping
export const tripStatusConfig: Record<TripStatus, { label: string; color: string; bgColor: string }> = {
  'planned': { label: 'Zaplanowany', color: 'text-blue-700', bgColor: 'bg-blue-100' },
  'in-progress': { label: 'W trakcie', color: 'text-amber-700', bgColor: 'bg-amber-100' },
  'completed': { label: 'Zakończony', color: 'text-green-700', bgColor: 'bg-green-100' },
  'cancelled': { label: 'Anulowany', color: 'text-gray-700', bgColor: 'bg-gray-100' },
}
