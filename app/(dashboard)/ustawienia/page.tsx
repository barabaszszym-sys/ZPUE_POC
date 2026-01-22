import { DashboardHeader } from "@/components/dashboard-header"
import { PagePlaceholder } from "@/components/page-placeholder"

export default function UstawieniaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Ustawienia"
        description="Konfiguracja systemu"
      />
      <div className="flex-1 p-6">
        <PagePlaceholder
          title="Moduł Ustawień"
          description="Konfiguracja firmy, użytkowników, uprawnień, integracji z zewnętrznymi systemami i parametrów aplikacji."
        />
      </div>
    </div>
  )
}
