import { DashboardHeader } from "@/components/dashboard-header"
import { PagePlaceholder } from "@/components/page-placeholder"

export default function SprzetPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Sprzęt"
        description="Zarządzanie wyposażeniem serwisowym"
      />
      <div className="flex-1 p-6">
        <PagePlaceholder
          title="Moduł Sprzętu"
          description="Katalog sprzętu i narzędzi. Śledzenie lokalizacji, stanu technicznego i przypisania do ekip lub pojazdów."
        />
      </div>
    </div>
  )
}
