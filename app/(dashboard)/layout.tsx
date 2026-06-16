import React from "react"
import { Sidebar } from "@/components/sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="min-w-0 md:ml-16 lg:ml-[272px]">
        <div className="mx-auto w-full max-w-[1360px]">{children}</div>
      </main>
    </div>
  )
}
