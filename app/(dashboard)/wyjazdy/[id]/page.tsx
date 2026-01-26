import { DashboardHeader } from "@/components/dashboard-header"
import { TripDetail } from "@/components/trips/trip-detail"

interface TripDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function TripDetailPage({ params }: TripDetailPageProps) {
  const { id } = await params

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Szczegoly wyjazdu"
        description="Podglad i zarzadzanie wyjazdem"
      />
      <div className="flex-1 p-6">
        <TripDetail tripId={id} />
      </div>
    </div>
  )
}
