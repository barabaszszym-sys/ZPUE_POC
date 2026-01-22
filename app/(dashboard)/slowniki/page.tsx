import { DashboardHeader } from "@/components/dashboard-header"
import { PagePlaceholder } from "@/components/page-placeholder"

export default function SlownikiPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Słowniki"
        description="Konfiguracja słowników systemowych"
      />
      <div className="flex-1 p-6">
        <PagePlaceholder
          title="Moduł Słowników"
          description="Zarządzanie słownikami: typy usług, kategorie sprzętu, statusy zleceń, regiony i inne parametry konfiguracyjne systemu."
        />
      </div>
    </div>
  )
}
