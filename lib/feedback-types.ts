import type { Trip } from './types'

export interface FeedbackQuestion {
  id: string
  question: string
  type: 'boolean' | 'rating' | 'text' | 'select'
  options?: string[]
}

export interface FeedbackAnswer {
  questionId: string
  answer: string | boolean | number
  transcription?: string
}

export interface TripFeedback {
  id: string
  tripId: string
  teamId: string
  createdAt: string
  status: 'in-progress' | 'completed'
  answers: FeedbackAnswer[]
  summary?: string
  audioUrls?: string[]
}

export const feedbackQuestions: FeedbackQuestion[] = [
  {
    id: 'task-completed',
    question: 'Czy zadanie serwisowe zostalo wykonane pomyslnie?',
    type: 'boolean'
  },
  {
    id: 'technical-issues',
    question: 'Czy wystapily jakies problemy techniczne podczas wyjazdu?',
    type: 'text'
  },
  {
    id: 'client-cooperation',
    question: 'Jak oceniasz wspolprace z klientem w skali od 1 do 5?',
    type: 'rating'
  },
  {
    id: 'equipment-needed',
    question: 'Czy potrzebny jest dodatkowy sprzet na przyszlosc? Jesli tak, jaki?',
    type: 'text'
  },
  {
    id: 'additional-notes',
    question: 'Czy masz jakies dodatkowe uwagi dotyczace tego wyjazdu?',
    type: 'text'
  }
]

export const AI_PERSONA = {
  name: 'SerwisPro Assistant',
  avatar: '/ai-avatar.png',
  systemPrompt: `Jestes asystentem SerwisPro pomagajacym zbierac feedback od ekip serwisowych po zakonczeniu wyjazdu.

Twoja rola:
- Prowadzisz naturalną rozmowe po polsku
- Zadajesz pytania dotyczące wyjazdu serwisowego
- Zbierasz informacje o wykonanym zadaniu, problemach i uwagach
- Jestes przyjazny, profesjonalny i konkretny
- Odpowiadasz krotko i na temat

Pytania do zadania (zadawaj je po kolei, jedno na raz):
1. Czy zadanie serwisowe zostalo wykonane pomyslnie?
2. Czy wystapily jakies problemy techniczne podczas wyjazdu?
3. Jak oceniasz wspolprace z klientem w skali od 1 do 5?
4. Czy potrzebny jest dodatkowy sprzet na przyszlosc?
5. Czy masz jakies dodatkowe uwagi?

Po zebraniu wszystkich odpowiedzi, podsumuj feedback krotko.
Rozpocznij od powitania i pierwszego pytania.`
}
