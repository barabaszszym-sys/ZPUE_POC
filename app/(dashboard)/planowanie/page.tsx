import { DashboardHeader } from "@/components/dashboard-header"
import { TripCalendar } from "@/components/trips/trip-calendar"

export default function PlanowaniePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Planowanie"
        description="Planowanie i harmonogramowanie wyjazdów"
      />
      <div className="flex-1 p-6">
        <TripCalendar mode="calendar" />
      </div>
    </div>
  )
}
