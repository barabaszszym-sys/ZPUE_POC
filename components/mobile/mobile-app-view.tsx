"use client"

import { useState } from "react"
import { MobileOrdersList } from "./mobile-orders-list"
import { MobileOrderDetail } from "./mobile-order-detail"

interface MobileAppViewProps {
  teamId: string
}

export function MobileAppView({ teamId }: MobileAppViewProps) {
  const [currentView, setCurrentView] = useState<"list" | "detail">("list")
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)

  const handleSelectOrder = (orderId: string) => {
    setSelectedOrderId(orderId)
    setCurrentView("detail")
  }

  const handleBack = () => {
    setCurrentView("list")
    setSelectedOrderId(null)
  }

  if (currentView === "detail" && selectedOrderId) {
    return (
      <MobileOrderDetail 
        orderId={selectedOrderId} 
        teamId={teamId} 
        onBack={handleBack}
      />
    )
  }

  return (
    <MobileOrdersList 
      teamId={teamId} 
      onSelectOrder={handleSelectOrder}
    />
  )
}
