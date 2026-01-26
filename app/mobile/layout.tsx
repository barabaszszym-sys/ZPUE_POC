import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "ZPUE - Aplikacja Ekipy",
  description: "Aplikacja mobilna dla ekip serwisowych ZPUE",
}

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {children}
    </div>
  )
}
