import { DashboardHeader } from "@/components/dashboard-header"
import { OrderDetail } from "@/components/orders/order-detail"

interface OrderPageProps {
  params: Promise<{ id: string }>
}

export default async function OrderPage({ params }: OrderPageProps) {
  const { id } = await params

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Szczegoly zlecenia"
        description="Podglad i edycja zlecenia serwisowego"
      />
      <div className="flex-1 p-6">
        <OrderDetail orderId={id} />
      </div>
    </div>
  )
}
