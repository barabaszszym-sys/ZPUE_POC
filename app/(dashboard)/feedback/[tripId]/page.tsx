import { DashboardHeader } from '@/components/dashboard-header'
import { FeedbackForm } from '@/components/feedback/feedback-form'

interface FeedbackTripPageProps {
  params: Promise<{ tripId: string }>
}

export default async function FeedbackTripPage({ params }: FeedbackTripPageProps) {
  const { tripId } = await params

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Formularz feedbacku"
        description="Rozmowa z asystentem AI"
      />
      <div className="flex-1 p-6">
        <FeedbackForm tripId={tripId} />
      </div>
    </div>
  )
}
