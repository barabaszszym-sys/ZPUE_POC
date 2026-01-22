import { DashboardHeader } from "@/components/dashboard-header"
import { TripCalendar } from "@/components/trips/trip-calendar"

export default function WyjazdyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Wyjazdy"
        description="Zarządzanie wyjazdami ekip serwisowych"
      />
      <div className="flex-1 p-6">
        <TripCalendar mode="list-map" />
      </div>
    </div>
  )
}
