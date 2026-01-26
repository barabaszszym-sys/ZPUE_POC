import { DashboardHeader } from "@/components/dashboard-header"
import { OrderForm } from "@/components/orders/order-form"

export default function NoweZleceniePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Nowe zgloszenie"
        description="Formularz zgloszenia serwisowego"
      />
      <div className="flex-1 p-6">
        <div className="max-w-3xl mx-auto">
          <OrderForm />
        </div>
      </div>
    </div>
  )
}
