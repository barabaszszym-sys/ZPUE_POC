import { DashboardHeader } from "@/components/dashboard-header"
import { VehicleTable } from "@/components/vehicles/vehicle-table"

export default function SamochodyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Samochody"
        description="Flota pojazdow serwisowych"
      />
      <div className="flex-1 p-6">
        <VehicleTable />
      </div>
    </div>
  )
}
