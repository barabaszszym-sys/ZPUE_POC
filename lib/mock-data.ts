import type { Client, Team, Vehicle, Equipment, Trip } from './types'

export const mockClients: Client[] = [
  {
    id: 'client-1',
    name: 'Fabryka Mebli Kowalski',
    address: 'ul. Przemysłowa 15',
    city: 'Warszawa',
    postalCode: '02-255',
    phone: '+48 22 123 45 67',
    email: 'biuro@meblekowalski.pl',
    lat: 52.2297,
    lng: 21.0122
  },
  {
    id: 'client-2',
    name: 'Centrum Handlowe Galaxy',
    address: 'ul. Handlowa 100',
    city: 'Kraków',
    postalCode: '30-001',
    phone: '+48 12 987 65 43',
    email: 'admin@galaxykrakow.pl',
    lat: 50.0647,
    lng: 19.9450
  },
  {
    id: 'client-3',
    name: 'Hotel Słoneczny',
    address: 'ul. Nadmorska 25',
    city: 'Gdańsk',
    postalCode: '80-001',
    phone: '+48 58 111 22 33',
    email: 'recepcja@hotelsloneczny.pl',
    lat: 54.3520,
    lng: 18.6466
  },
  {
    id: 'client-4',
    name: 'Szpital Miejski nr 2',
    address: 'ul. Medyczna 8',
    city: 'Wrocław',
    postalCode: '50-100',
    phone: '+48 71 444 55 66',
    email: 'techniczny@szpital2.wroclaw.pl',
    lat: 51.1079,
    lng: 17.0385
  },
  {
    id: 'client-5',
    name: 'Biurowiec Skyline',
    address: 'ul. Biznesowa 42',
    city: 'Poznań',
    postalCode: '60-200',
    phone: '+48 61 777 88 99',
    email: 'administracja@skyline.poznan.pl',
    lat: 52.4064,
    lng: 16.9252
  },
]

export const mockTeams: Team[] = [
  {
    id: 'team-1',
    name: 'Ekipa Alfa',
    color: '#3b82f6',
    members: [
      { id: 'member-1', name: 'Jan Kowalski', role: 'Kierownik', phone: '+48 600 100 100' },
      { id: 'member-2', name: 'Piotr Nowak', role: 'Technik', phone: '+48 600 100 101' },
    ]
  },
  {
    id: 'team-2',
    name: 'Ekipa Beta',
    color: '#10b981',
    members: [
      { id: 'member-3', name: 'Adam Wiśniewski', role: 'Kierownik', phone: '+48 600 200 200' },
      { id: 'member-4', name: 'Tomasz Zieliński', role: 'Technik', phone: '+48 600 200 201' },
      { id: 'member-5', name: 'Marcin Lewandowski', role: 'Technik', phone: '+48 600 200 202' },
    ]
  },
  {
    id: 'team-3',
    name: 'Ekipa Gamma',
    color: '#f59e0b',
    members: [
      { id: 'member-6', name: 'Krzysztof Wójcik', role: 'Kierownik', phone: '+48 600 300 300' },
      { id: 'member-7', name: 'Michał Kamiński', role: 'Technik', phone: '+48 600 300 301' },
    ]
  },
]

export const mockVehicles: Vehicle[] = [
  { id: 'vehicle-1', brand: 'Mercedes', model: 'Sprinter', plateNumber: 'WA 12345', type: 'van', currentLocation: 'Baza - Warszawa' },
  { id: 'vehicle-2', brand: 'Ford', model: 'Transit', plateNumber: 'WA 67890', type: 'van', currentLocation: 'U klienta - Krakow' },
  { id: 'vehicle-3', brand: 'Iveco', model: 'Daily', plateNumber: 'WA 11111', type: 'truck', currentLocation: 'W trasie' },
  { id: 'vehicle-4', brand: 'Volkswagen', model: 'Caddy', plateNumber: 'WA 22222', type: 'car', currentLocation: 'Baza - Warszawa' },
]

export const mockEquipment: Equipment[] = [
  { id: 'equip-1', name: 'Zestaw narzędzi podstawowy', category: 'Narzędzia' },
  { id: 'equip-2', name: 'Spawarka MIG/MAG', category: 'Spawanie' },
  { id: 'equip-3', name: 'Kompresor 50L', category: 'Pneumatyka' },
  { id: 'equip-4', name: 'Drabina teleskopowa 6m', category: 'Dostęp' },
  { id: 'equip-5', name: 'Generator prądotwórczy', category: 'Elektryka' },
  { id: 'equip-6', name: 'Kamera termowizyjna', category: 'Diagnostyka' },
]

// Funkcja generująca przykładowe wyjazdy
function generateMockTrips(): Trip[] {
  const today = new Date()
  const trips: Trip[] = []
  
  const tripTemplates = [
    { clientId: 'client-1', teamId: 'team-1', vehicleId: 'vehicle-1', equipmentIds: ['equip-1', 'equip-2'] },
    { clientId: 'client-2', teamId: 'team-2', vehicleId: 'vehicle-2', equipmentIds: ['equip-1', 'equip-4'] },
    { clientId: 'client-3', teamId: 'team-1', vehicleId: 'vehicle-3', equipmentIds: ['equip-1', 'equip-5'] },
    { clientId: 'client-4', teamId: 'team-3', vehicleId: 'vehicle-4', equipmentIds: ['equip-1', 'equip-6'] },
    { clientId: 'client-5', teamId: 'team-2', vehicleId: 'vehicle-1', equipmentIds: ['equip-1', 'equip-3'] },
  ]
  
  const statuses: Array<'planned' | 'in-progress' | 'completed' | 'cancelled'> = ['planned', 'in-progress', 'completed', 'cancelled']
  const times = ['08:00', '09:30', '11:00', '13:00', '14:30', '16:00']
  
  // Generuj wyjazdy na najbliższe 30 dni (wstecz i w przód)
  for (let dayOffset = -15; dayOffset <= 15; dayOffset++) {
    const date = new Date(today)
    date.setDate(date.getDate() + dayOffset)
    
    // 0-3 wyjazdy dziennie
    const tripsPerDay = Math.floor(Math.random() * 4)
    
    for (let i = 0; i < tripsPerDay; i++) {
      const template = tripTemplates[Math.floor(Math.random() * tripTemplates.length)]
      const timeIndex = Math.floor(Math.random() * times.length)
      
      let status: 'planned' | 'in-progress' | 'completed' | 'cancelled'
      if (dayOffset < 0) {
        status = Math.random() > 0.1 ? 'completed' : 'cancelled'
      } else if (dayOffset === 0) {
        status = Math.random() > 0.5 ? 'in-progress' : 'planned'
      } else {
        status = 'planned'
      }
      
      trips.push({
        id: `trip-${date.toISOString().split('T')[0]}-${i}`,
        clientId: template.clientId,
        date: date.toISOString().split('T')[0],
        startTime: times[timeIndex],
        teamId: template.teamId,
        vehicleId: template.vehicleId,
        equipmentIds: template.equipmentIds,
        status,
        notes: Math.random() > 0.7 ? 'Przegląd okresowy instalacji' : undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
    }
  }
  
  return trips.sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
}

export const mockTrips: Trip[] = generateMockTrips()
