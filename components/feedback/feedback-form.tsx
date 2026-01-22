"use client"

import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import type { Trip, Client, Team, Vehicle } from '@/lib/types'
import { getTrips, getClients, getTeams, getVehicles } from '@/lib/local-storage'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AIPersona } from './ai-persona'
import { SpeechInput } from './speech-input'
import { TranscriptionDisplay } from './transcription-display'
import { Send, Keyboard, Mic } from 'lucide-react'

interface FeedbackFormProps {
  tripId?: string
}

type AIStatus = 'idle' | 'listening' | 'thinking' | 'speaking'

interface DisplayMessage {
  role: 'user' | 'assistant'
  content: string
  audioBase64?: string
}

export function FeedbackForm({ tripId }: FeedbackFormProps) {
  const [trip, setTrip] = useState<Trip | null>(null)
  const [client, setClient] = useState<Client | null>(null)
  const [team, setTeam] = useState<Team | null>(null)
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  
  const [aiStatus, setAiStatus] = useState<AIStatus>('idle')
  const [inputMode, setInputMode] = useState<'voice' | 'text'>('voice')
  const [textInput, setTextInput] = useState('')
  const [messages, setMessages] = useState<DisplayMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  
  const conversationStartedRef = useRef(false)

  // Load trip data
  useEffect(() => {
    if (tripId) {
      const trips = getTrips()
      const foundTrip = trips.find(t => t.id === tripId)
      if (foundTrip) {
        setTrip(foundTrip)
        const clients = getClients()
        const teams = getTeams()
        const vehicles = getVehicles()
        setClient(clients.find(c => c.id === foundTrip.clientId) || null)
        setTeam(teams.find(t => t.id === foundTrip.teamId) || null)
        setVehicle(vehicles.find(v => v.id === foundTrip.vehicleId) || null)
      }
    }
  }, [tripId])

  const tripContext = useMemo(() => {
    if (trip && client && team) {
      return `
Wyjazd: ${trip.date}
Klient: ${client.name}, ${client.address}, ${client.city}
Ekipa: ${team.name}
Samochod: ${vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Brak'}
Status: ${trip.status}
      `.trim()
    }
    return undefined
  }, [trip, client, team, vehicle])

  // Send message to AI
  const sendMessageToAI = useCallback(async (userMessage: string) => {
    if (isLoading) return
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)
    setAiStatus('thinking')
    
    try {
      const response = await fetch('/api/feedback/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: userMessage }],
          tripContext
        })
      })
      
      if (response.ok) {
        const data = await response.json()
        const assistantMessage = data.text || data.content || 'Przepraszam, wystapil blad.'
        setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }])
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Przepraszam, wystapil blad polaczenia.' }])
      }
    } catch (error) {
      console.error('Chat error:', error)
      setMessages(prev => [...prev, { role: 'assistant', content: 'Przepraszam, wystapil blad.' }])
    } finally {
      setIsLoading(false)
      setAiStatus('idle')
    }
  }, [isLoading, messages, tripContext])

  // Auto-start conversation
  useEffect(() => {
    if (!conversationStartedRef.current && tripContext && messages.length === 0) {
      conversationStartedRef.current = true
      sendMessageToAI('Rozpocznij zbieranie feedbacku.')
    }
  }, [tripContext, messages.length, sendMessageToAI])

  const handleTranscription = useCallback((text: string) => {
    if (text.trim()) {
      sendMessageToAI(text)
    }
  }, [sendMessageToAI])

  const handleTextSubmit = useCallback(() => {
    if (textInput.trim()) {
      sendMessageToAI(textInput)
      setTextInput('')
    }
  }, [textInput, sendMessageToAI])

  const handleRecordingStart = useCallback(() => {
    setAiStatus('listening')
  }, [])

  const handleRecordingEnd = useCallback(() => {
    setAiStatus('idle')
  }, [])

  const handleAudioPlay = useCallback(() => {
    setAiStatus('speaking')
  }, [])

  const handleAudioEnd = useCallback(() => {
    setAiStatus('idle')
  }, [])

  if (!tripId) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground text-center">
            Wybierz wyjazd, aby rozpoczac zbieranie feedbacku.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Trip info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Informacje o wyjezdzie</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {client && (
            <div>
              <span className="text-muted-foreground">Klient:</span>
              <p className="font-medium">{client.name}</p>
              <p className="text-muted-foreground">{client.address}, {client.city}</p>
            </div>
          )}
          {trip && (
            <div>
              <span className="text-muted-foreground">Data:</span>
              <p className="font-medium">{trip.date}</p>
            </div>
          )}
          {team && (
            <div>
              <span className="text-muted-foreground">Ekipa:</span>
              <p className="font-medium flex items-center gap-2">
                <span 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: team.color }}
                />
                {team.name}
              </p>
            </div>
          )}
          {vehicle && (
            <div>
              <span className="text-muted-foreground">Samochod:</span>
              <p className="font-medium">{vehicle.brand} {vehicle.model}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Chat area */}
      <Card className="lg:col-span-2">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Feedback - rozmowa z AI</CardTitle>
            <div className="flex gap-2">
              <Button
                variant={inputMode === 'voice' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setInputMode('voice')}
              >
                <Mic className="h-4 w-4 mr-1" />
                Glos
              </Button>
              <Button
                variant={inputMode === 'text' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setInputMode('text')}
              >
                <Keyboard className="h-4 w-4 mr-1" />
                Tekst
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* AI Persona */}
          <div className="p-6 border-b bg-muted/30">
            <AIPersona status={aiStatus} />
          </div>

          {/* Messages */}
          <TranscriptionDisplay 
            messages={messages}
            isLoading={isLoading}
            onAudioPlay={handleAudioPlay}
            onAudioEnd={handleAudioEnd}
          />

          {/* Input area */}
          <div className="p-6 border-t">
            {inputMode === 'voice' ? (
              <SpeechInput
                onTranscription={handleTranscription}
                onRecordingStart={handleRecordingStart}
                onRecordingEnd={handleRecordingEnd}
                disabled={isLoading}
              />
            ) : (
              <div className="flex gap-2">
                <Input
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Wpisz swoja odpowiedz..."
                  onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit()}
                  disabled={isLoading}
                />
                <Button 
                  onClick={handleTextSubmit}
                  disabled={!textInput.trim() || isLoading}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
