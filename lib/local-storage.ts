import type { Client, Team, Vehicle, Equipment, Trip, Order } from './types'
import { mockClients, mockTeams, mockVehicles, mockEquipment, mockTrips, mockOrders } from './mock-data'

const STORAGE_KEYS = {
  clients: 'serwispro_clients',
  teams: 'serwispro_teams',
  vehicles: 'serwispro_vehicles',
  equipment: 'serwispro_equipment',
  trips: 'serwispro_trips',
  orders: 'serwispro_orders',
  initialized: 'serwispro_initialized',
}

// Inicjalizacja danych w Local Storage
export function initializeLocalStorage(): void {
  if (typeof window === 'undefined') return
  
  const isInitialized = localStorage.getItem(STORAGE_KEYS.initialized)
  
  if (!isInitialized) {
    localStorage.setItem(STORAGE_KEYS.clients, JSON.stringify(mockClients))
    localStorage.setItem(STORAGE_KEYS.teams, JSON.stringify(mockTeams))
    localStorage.setItem(STORAGE_KEYS.vehicles, JSON.stringify(mockVehicles))
    localStorage.setItem(STORAGE_KEYS.equipment, JSON.stringify(mockEquipment))
    localStorage.setItem(STORAGE_KEYS.trips, JSON.stringify(mockTrips))
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(mockOrders))
    localStorage.setItem(STORAGE_KEYS.initialized, 'true')
  }
}

// Resetowanie danych do wartości początkowych
export function resetLocalStorage(): void {
  if (typeof window === 'undefined') return
  
  localStorage.removeItem(STORAGE_KEYS.initialized)
  initializeLocalStorage()
}

// Klienci
export function getClients(): Client[] {
  if (typeof window === 'undefined') return mockClients
  initializeLocalStorage()
  const data = localStorage.getItem(STORAGE_KEYS.clients)
  return data ? JSON.parse(data) : mockClients
}

export function getClientById(id: string): Client | undefined {
  return getClients().find(c => c.id === id)
}

export function saveClient(client: Client): void {
  const clients = getClients()
  const index = clients.findIndex(c => c.id === client.id)
  if (index >= 0) {
    clients[index] = client
  } else {
    clients.push(client)
  }
  localStorage.setItem(STORAGE_KEYS.clients, JSON.stringify(clients))
}

// Ekipy
export function getTeams(): Team[] {
  if (typeof window === 'undefined') return mockTeams
  initializeLocalStorage()
  const data = localStorage.getItem(STORAGE_KEYS.teams)
  return data ? JSON.parse(data) : mockTeams
}

export function getTeamById(id: string): Team | undefined {
  return getTeams().find(t => t.id === id)
}

// Samochody
export function getVehicles(): Vehicle[] {
  if (typeof window === 'undefined') return mockVehicles
  initializeLocalStorage()
  const data = localStorage.getItem(STORAGE_KEYS.vehicles)
  return data ? JSON.parse(data) : mockVehicles
}

export function getVehicleById(id: string): Vehicle | undefined {
  return getVehicles().find(v => v.id === id)
}

// Sprzęt
export function getEquipment(): Equipment[] {
  if (typeof window === 'undefined') return mockEquipment
  initializeLocalStorage()
  const data = localStorage.getItem(STORAGE_KEYS.equipment)
  return data ? JSON.parse(data) : mockEquipment
}

export function getEquipmentById(id: string): Equipment | undefined {
  return getEquipment().find(e => e.id === id)
}

// Wyjazdy
export function getTrips(): Trip[] {
  if (typeof window === 'undefined') return mockTrips
  initializeLocalStorage()
  const data = localStorage.getItem(STORAGE_KEYS.trips)
  return data ? JSON.parse(data) : mockTrips
}

export function getTripById(id: string): Trip | undefined {
  return getTrips().find(t => t.id === id)
}

export function getTripsByDate(date: string): Trip[] {
  return getTrips().filter(t => t.date === date)
}

export function saveTrip(trip: Trip): void {
  const trips = getTrips()
  const index = trips.findIndex(t => t.id === trip.id)
  if (index >= 0) {
    trips[index] = { ...trip, updatedAt: new Date().toISOString() }
  } else {
    trips.push({ ...trip, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
  }
  localStorage.setItem(STORAGE_KEYS.trips, JSON.stringify(trips))
}

export function deleteTrip(id: string): void {
  const trips = getTrips().filter(t => t.id !== id)
  localStorage.setItem(STORAGE_KEYS.trips, JSON.stringify(trips))
}

// Zlecenia
export function getOrders(): Order[] {
  if (typeof window === 'undefined') return mockOrders
  initializeLocalStorage()
  const data = localStorage.getItem(STORAGE_KEYS.orders)
  return data ? JSON.parse(data) : mockOrders
}

export function getOrderById(id: string): Order | undefined {
  return getOrders().find(o => o.id === id)
}

export function saveOrder(order: Order): void {
  const orders = getOrders()
  const index = orders.findIndex(o => o.id === order.id)
  if (index >= 0) {
    orders[index] = { ...order, updatedAt: new Date().toISOString() }
  } else {
    orders.push({ ...order, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
  }
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders))
}

export function deleteOrder(id: string): void {
  const orders = getOrders().filter(o => o.id !== id)
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders))
}
