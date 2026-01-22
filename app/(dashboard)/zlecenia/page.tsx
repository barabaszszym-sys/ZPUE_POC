import { DashboardHeader } from "@/components/dashboard-header"
import { PagePlaceholder } from "@/components/page-placeholder"

export default function ZleceniaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Zlecenia"
        description="Zarządzanie zleceniami serwisowymi"
      />
      <div className="flex-1 p-6">
        <PagePlaceholder
          title="Moduł Zleceń"
          description="Lista zleceń od klientów. Przyjmowanie nowych zleceń, przypisywanie do wyjazdów, śledzenie statusu realizacji."
        />
      </div>
    </div>
  )
}
