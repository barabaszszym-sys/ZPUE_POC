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

// Event typu timeline dla wyjazdu
export type TripEventType = 
  | 'created' 
  | 'edited' 
  | 'status_changed' 
  | 'task_added'
  | 'task_completed'
  | 'attachment_added'
  | 'comment_added'

export interface TripEvent {
  id: string
  type: TripEventType
  description: string
  timestamp: string
  userId?: string
  metadata?: Record<string, unknown>
}

// Zadanie do wykonania
export interface TripTask {
  id: string
  title: string
  completed: boolean
  createdAt: string
  completedAt?: string
}

// Załącznik
export interface TripAttachment {
  id: string
  name: string
  type: 'image' | 'document' | 'protocol'
  url: string // placeholder - w POC tylko nazwa
  uploadedBy: 'coordinator' | 'team'
  uploadedAt: string
}

// Wyjazd
export interface Trip {
  id: string
  clientId: string
  orderId?: string // Powiazanie ze zleceniem
  date: string // ISO date string
  startTime: string // HH:mm
  endTime?: string // HH:mm
  teamId: string
  vehicleId: string
  equipmentIds: string[]
  status: TripStatus
  notes?: string
  events?: TripEvent[]
  tasks?: TripTask[]
  attachments?: TripAttachment[]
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

// Typy wyrobów
export const productTypes = [
  'Stacje ładowania samochodów elektrycznych',
  'Stacje ładowania samochodów elektrycznych z magazynem energii',
  'Magazyny energii',
  'Kontenerowe stacje transformatorowe',
  'Rozdzielnice średniego napięcia',
  'Rozdzielnice niskiego napięcia',
  'Słupowe stacje transformatorowe',
  'Łączniki napowietrzne',
  'Żerdzie i fundamenty',
  'Szynoprzewody',
] as const

export type ProductType = typeof productTypes[number]

// Status zlecenia
export type OrderStatus = 'new' | 'evaluation' | 'pending' | 'in-progress' | 'completed' | 'rejected' | 'archived'

export const orderStatusConfig: Record<OrderStatus, { label: string; color: string; bgColor: string }> = {
  'new': { label: 'Nowe', color: 'text-blue-700', bgColor: 'bg-blue-100' },
  'evaluation': { label: 'W ocenie', color: 'text-purple-700', bgColor: 'bg-purple-100' },
  'pending': { label: 'Oczekujace', color: 'text-indigo-700', bgColor: 'bg-indigo-100' },
  'in-progress': { label: 'W realizacji', color: 'text-amber-700', bgColor: 'bg-amber-100' },
  'completed': { label: 'Zakonczone', color: 'text-green-700', bgColor: 'bg-green-100' },
  'rejected': { label: 'Odrzucone', color: 'text-red-700', bgColor: 'bg-red-100' },
  'archived': { label: 'Zarchiwizowane', color: 'text-gray-700', bgColor: 'bg-gray-100' },
}

// Kolejność statusów do dropdown
export const orderStatusFlow: OrderStatus[] = ['new', 'evaluation', 'pending', 'in-progress', 'completed', 'rejected']

// Typ realizacji
export type RealizationType = 'warranty' | 'paid'

export const realizationTypeConfig: Record<RealizationType, { label: string; color: string; bgColor: string }> = {
  'warranty': { label: 'Reklamacja (gwarancja)', color: 'text-green-700', bgColor: 'bg-green-100' },
  'paid': { label: 'Dodatkowo platne', color: 'text-blue-700', bgColor: 'bg-blue-100' },
}

// Koszt w realizacji
export interface RealizationCost {
  id: string
  name: string
  price: number
}

// Realizacja zlecenia
export interface OrderRealization {
  type: RealizationType | null
  costs: RealizationCost[] // Lista kosztów
  workScope: string // Zakres prac
  estimatedCost: number | null // Wycena (suma kosztów)
  notes: string // Uwagi
}

// Event typu timeline
export type OrderEventType = 
  | 'created' 
  | 'edited' 
  | 'status_changed' 
  | 'realization_updated'
  | 'trip_assigned'
  | 'trip_completed'
  | 'comment_added'

export interface OrderEvent {
  id: string
  type: OrderEventType
  description: string
  timestamp: string
  userId?: string // W przyszlosci - kto wykonał akcję
  metadata?: Record<string, unknown>
}

// Zgłoszenie / Zlecenie
export interface Order {
  id: string
  reportDate: string // Data zgłoszenia
  clientName: string // Nazwa klienta
  orderSymbol: string // Symbol zamówienia/faktury
  productType: ProductType // Nazwa wyrobu
  serialNumber: string // Nr fabryczny urządzenia
  installationAddress: string // Miejsce instalacji (pełen adres)
  defectDescription: string // Opis wady
  attachments: string[] // Placeholder - nazwy plików
  contactPhone: string // Telefon kontaktowy
  contactEmail: string // E-mail kontaktowy
  acceptedCostWarning: boolean // Checkbox o kosztach
  acceptedPrivacyPolicy: boolean // Checkbox RODO
  status: OrderStatus
  realization?: OrderRealization // Dane realizacji
  events: OrderEvent[] // Historia zdarzeń
  createdAt: string
  updatedAt: string
}
