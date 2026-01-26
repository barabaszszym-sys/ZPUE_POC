import { DashboardHeader } from "@/components/dashboard-header"
import { OrderTable } from "@/components/orders/order-table"

export default function ZleceniaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Zlecenia"
        description="Zarzadzanie zleceniami serwisowymi"
      />
      <div className="flex-1 p-6">
        <OrderTable />
      </div>
    </div>
  )
}
