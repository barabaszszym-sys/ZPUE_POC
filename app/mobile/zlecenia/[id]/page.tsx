"use client"

import { useSearchParams } from "next/navigation"
import { use, Suspense } from "react"
import { MobileOrderDetail } from "@/components/mobile/mobile-order-detail"

function MobileOrderDetailContent({ orderId }: { orderId: string }) {
  const searchParams = useSearchParams()
  const teamId = searchParams.get("teamId") || ""

  return <MobileOrderDetail orderId={orderId} teamId={teamId} />
}

export default function MobileOrderDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = use(params)
  
  return (
    <Suspense fallback={
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    }>
      <MobileOrderDetailContent orderId={id} />
    </Suspense>
  )
}
