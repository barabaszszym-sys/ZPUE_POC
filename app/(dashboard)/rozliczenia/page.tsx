import { DashboardHeader } from "@/components/dashboard-header"
import { PagePlaceholder } from "@/components/page-placeholder"

export default function RozliczeniaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Rozliczenia"
        description="Rozliczenia wyjazdów i kosztów"
      />
      <div className="flex-1 p-6">
        <PagePlaceholder
          title="Moduł Rozliczeń"
          description="Rozliczanie wyjazdów, kilometrówki, kosztów materiałów i robocizny. Raporty finansowe i eksport danych."
        />
      </div>
    </div>
  )
}
