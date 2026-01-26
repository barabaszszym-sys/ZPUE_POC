"use client"

import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { MobileOrdersList } from "@/components/mobile/mobile-orders-list"

function MobilePageContent() {
  const searchParams = useSearchParams()
  const teamId = searchParams.get("teamId") || ""

  return <MobileOrdersList teamId={teamId} />
}

export default function MobilePage() {
  return (
    <Suspense fallback={
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    }>
      <MobilePageContent />
    </Suspense>
  )
}
