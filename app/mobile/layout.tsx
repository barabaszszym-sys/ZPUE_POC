import type { Metadata } from "next"
import "@/app/globals.css"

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
    <html lang="pl">
      <body className="min-h-screen bg-white text-zinc-900">
        {children}
      </body>
    </html>
  )
}
