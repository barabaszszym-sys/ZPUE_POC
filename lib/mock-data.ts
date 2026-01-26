import type { Client, Team, Vehicle, Equipment, Trip, Order, ProductType } from './types'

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
  { id: 'vehicle-2', brand: 'Ford', model: 'Transit', plateNumber: 'WA 67890', type: 'van', currentLocation: 'U klienta - Kraków' },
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
  
  // Wyjazdy powiązane ze zleceniami (stałe ID dla łatwego testowania)
  const orderTrips: Trip[] = [
    {
      id: 'trip-order-1001-1',
      clientId: 'client-1',
      orderId: 'order-1001',
      date: '2026-01-21',
      startTime: '08:00',
      endTime: '16:00',
      teamId: 'team-1',
      vehicleId: 'vehicle-1',
      equipmentIds: ['equip-1', 'equip-5'],
      status: 'in-progress',
      notes: 'Zlecenie: order-1001\nWyrób: Rozdzielnice niskiego napięcia\nAdres: ul. Przemysłowa 15, 02-255 Warszawa',
      events: [
        { id: 'tev-1', type: 'created', description: 'Wyjazd utworzony', timestamp: '2026-01-20T10:00:00Z' },
      ],
      createdAt: '2026-01-20T10:00:00Z',
      updatedAt: '2026-01-21T08:00:00Z',
    },
    {
      id: 'trip-order-1003-1',
      clientId: 'client-3',
      orderId: 'order-1003',
      date: '2026-01-25',
      startTime: '09:00',
      teamId: 'team-2',
      vehicleId: 'vehicle-2',
      equipmentIds: ['equip-1', 'equip-6'],
      status: 'planned',
      notes: 'Zlecenie: order-1003\nWyrób: Magazyny energii\nAdres: ul. Nadmorska 25, 80-001 Gdańsk',
      events: [
        { id: 'tev-2', type: 'created', description: 'Wyjazd utworzony', timestamp: '2026-01-22T14:00:00Z' },
      ],
      createdAt: '2026-01-22T14:00:00Z',
      updatedAt: '2026-01-22T14:00:00Z',
    },
    {
      id: 'trip-order-1005-1',
      clientId: 'client-5',
      orderId: 'order-1005',
      date: '2026-01-14',
      startTime: '07:30',
      endTime: '15:00',
      teamId: 'team-3',
      vehicleId: 'vehicle-3',
      equipmentIds: ['equip-1', 'equip-2', 'equip-6'],
      status: 'completed',
      notes: 'Zlecenie: order-1005\nWyrób: Rozdzielnice średniego napięcia\nAdres: ul. Biznesowa 42, 60-200 Poznań',
      events: [
        { id: 'tev-3', type: 'created', description: 'Wyjazd utworzony', timestamp: '2026-01-12T09:00:00Z' },
        { id: 'tev-4', type: 'status_changed', description: 'Status zmieniony na "Zakonczony"', timestamp: '2026-01-14T15:00:00Z' },
      ],
      createdAt: '2026-01-12T09:00:00Z',
      updatedAt: '2026-01-14T15:00:00Z',
    },
  ]
  
  const tripTemplates = [
    { clientId: 'client-1', teamId: 'team-1', vehicleId: 'vehicle-1', equipmentIds: ['equip-1', 'equip-2'] },
    { clientId: 'client-2', teamId: 'team-2', vehicleId: 'vehicle-2', equipmentIds: ['equip-1', 'equip-4'] },
    { clientId: 'client-3', teamId: 'team-1', vehicleId: 'vehicle-3', equipmentIds: ['equip-1', 'equip-5'] },
    { clientId: 'client-4', teamId: 'team-3', vehicleId: 'vehicle-4', equipmentIds: ['equip-1', 'equip-6'] },
    { clientId: 'client-5', teamId: 'team-2', vehicleId: 'vehicle-1', equipmentIds: ['equip-1', 'equip-3'] },
  ]
  
  const times = ['08:00', '09:30', '11:00', '13:00', '14:30', '16:00']
  
  // Generuj wyjazdy na najblizsze 30 dni (wstecz i w przod)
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
  
  // Dodaj wyjazdy powiązane ze zleceniami
  trips.push(...orderTrips)
  
  return trips.sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
}

export const mockTrips: Trip[] = generateMockTrips()

// Testowe zlecenia
export const mockOrders: Order[] = [
  {
    id: 'order-1001',
    reportDate: '2026-01-15',
    clientName: 'Fabryka Mebli Kowalski',
    orderSymbol: 'ZAM/2026/001',
    productType: 'Rozdzielnice niskiego napięcia' as ProductType,
    serialNumber: 'RNN-2024-00125',
    installationAddress: 'ul. Przemysłowa 15, 02-255 Warszawa',
    defectDescription: 'Uszkodzony wyłącznik główny - nie załączy się po wyładowaniu atmosferycznym.',
    attachments: [],
    contactPhone: '+48 22 123 45 67',
    contactEmail: 'biuro@meblekowalski.pl',
    acceptedCostWarning: true,
    acceptedPrivacyPolicy: true,
    status: 'in-progress',
    realization: {
      type: 'warranty',
      costs: [
        { id: 'cost-1', name: 'Wymiana wyłącznika głównego', price: 1500 },
        { id: 'cost-2', name: 'Dojazd ekipy', price: 350 },
      ],
      workScope: 'Wymiana uszkodzonego wyłącznika głównego z diagnostyką instalacji',
      estimatedCost: 1850,
      notes: ''
    },
    events: [
      { id: 'ev-1', type: 'created', description: 'Zlecenie zostalo utworzone', timestamp: '2026-01-15T08:30:00Z' },
      { id: 'ev-2', type: 'status_changed', description: 'Status zmieniony na "W realizacji"', timestamp: '2026-01-16T10:00:00Z' },
    ],
    createdAt: '2026-01-15T08:30:00Z',
    updatedAt: '2026-01-20T14:00:00Z',
  },
  {
    id: 'order-1002',
    reportDate: '2026-01-18',
    clientName: 'Centrum Handlowe Galaxy',
    orderSymbol: 'ZAM/2026/002',
    productType: 'Stacje ladowania samochodow elektrycznych' as ProductType,
    serialNumber: 'SLE-2025-00048',
    installationAddress: 'ul. Handlowa 100, 30-001 Kraków',
    defectDescription: 'Stacja ladowania nie komunikuje sie z aplikacja mobilna. Ladowanie dziala, ale brak danych w systemie.',
    attachments: [],
    contactPhone: '+48 12 987 65 43',
    contactEmail: 'admin@galaxykrakow.pl',
    acceptedCostWarning: true,
    acceptedPrivacyPolicy: true,
    status: 'evaluation',
    events: [
      { id: 'ev-3', type: 'created', description: 'Zlecenie zostalo utworzone', timestamp: '2026-01-18T11:00:00Z' },
    ],
    createdAt: '2026-01-18T11:00:00Z',
    updatedAt: '2026-01-18T11:00:00Z',
  },
  {
    id: 'order-1003',
    reportDate: '2026-01-20',
    clientName: 'Hotel Sloneczny',
    orderSymbol: 'ZAM/2026/003',
    productType: 'Magazyny energii' as ProductType,
    serialNumber: 'ME-2024-00089',
    installationAddress: 'ul. Nadmorska 25, 80-001 Gdańsk',
    defectDescription: 'Spadek pojemnosci magazynu energii o 30%. Podejrzenie uszkodzenia modulu baterii.',
    attachments: [],
    contactPhone: '+48 58 111 22 33',
    contactEmail: 'recepcja@hotelsloneczny.pl',
    acceptedCostWarning: true,
    acceptedPrivacyPolicy: true,
    status: 'pending',
    realization: {
      type: 'paid',
      costs: [
        { id: 'cost-3', name: 'Diagnostyka magazynu energii', price: 800 },
        { id: 'cost-4', name: 'Wymiana modulu baterii', price: 12000 },
        { id: 'cost-5', name: 'Kalibracja systemu', price: 500 },
      ],
      workScope: 'Pelna diagnostyka i wymiana uszkodzonego modulu baterii',
      estimatedCost: 13300,
      notes: 'Klient zaakceptowal wycene'
    },
    events: [
      { id: 'ev-4', type: 'created', description: 'Zlecenie zostalo utworzone', timestamp: '2026-01-20T09:00:00Z' },
      { id: 'ev-5', type: 'realization_updated', description: 'Dodano wycene prac', timestamp: '2026-01-21T14:00:00Z' },
    ],
    createdAt: '2026-01-20T09:00:00Z',
    updatedAt: '2026-01-21T14:00:00Z',
  },
  {
    id: 'order-1004',
    reportDate: '2026-01-22',
    clientName: 'Szpital Miejski nr 2',
    orderSymbol: 'ZAM/2026/004',
    productType: 'Kontenerowe stacje transformatorowe' as ProductType,
    serialNumber: 'KST-2023-00156',
    installationAddress: 'ul. Medyczna 8, 50-100 Wrocław',
    defectDescription: 'Alarm przegrzania transformatora. Wymagana pilna diagnostyka.',
    attachments: [],
    contactPhone: '+48 71 444 55 66',
    contactEmail: 'techniczny@szpital2.wroclaw.pl',
    acceptedCostWarning: true,
    acceptedPrivacyPolicy: true,
    status: 'new',
    events: [
      { id: 'ev-6', type: 'created', description: 'Zlecenie zostalo utworzone', timestamp: '2026-01-22T07:00:00Z' },
    ],
    createdAt: '2026-01-22T07:00:00Z',
    updatedAt: '2026-01-22T07:00:00Z',
  },
  {
    id: 'order-1005',
    reportDate: '2026-01-10',
    clientName: 'Biurowiec Skyline',
    orderSymbol: 'ZAM/2026/005',
    productType: 'Rozdzielnice średniego napięcia' as ProductType,
    serialNumber: 'RSN-2024-00078',
    installationAddress: 'ul. Biznesowa 42, 60-200 Poznań',
    defectDescription: 'Przeglad okresowy rozdzielnicy SN zgodnie z harmonogramem.',
    attachments: [],
    contactPhone: '+48 61 777 88 99',
    contactEmail: 'administracja@skyline.poznan.pl',
    acceptedCostWarning: true,
    acceptedPrivacyPolicy: true,
    status: 'completed',
    realization: {
      type: 'paid',
      costs: [
        { id: 'cost-6', name: 'Przeglad okresowy', price: 2500 },
        { id: 'cost-7', name: 'Wymiana oleju izolacyjnego', price: 1800 },
      ],
      workScope: 'Kompleksowy przeglad z wymiana oleju',
      estimatedCost: 4300,
      notes: 'Realizacja zakonczona pomyslnie'
    },
    events: [
      { id: 'ev-7', type: 'created', description: 'Zlecenie zostalo utworzone', timestamp: '2026-01-10T08:00:00Z' },
      { id: 'ev-8', type: 'status_changed', description: 'Status zmieniony na "Zakonczone"', timestamp: '2026-01-15T16:00:00Z' },
    ],
    createdAt: '2026-01-10T08:00:00Z',
    updatedAt: '2026-01-15T16:00:00Z',
  },
]
