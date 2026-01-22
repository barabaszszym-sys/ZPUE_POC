import { DashboardHeader } from "@/components/dashboard-header"
import { TeamList } from "@/components/teams/team-list"

export default function EkipyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Ekipy"
        description="Zarzadzanie ekipami serwisowymi"
      />
      <div className="flex-1 p-6">
        <TeamList />
      </div>
    </div>
  )
}
