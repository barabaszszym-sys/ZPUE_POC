"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Truck,
  Calendar,
  Users,
  Car,
  Wrench,
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  Menu,
  X,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const mainMenuItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Zlecenia", href: "/zlecenia", icon: ClipboardList },
  { name: "Wyjazdy", href: "/wyjazdy", icon: Truck },
  { name: "Planowanie", href: "/planowanie", icon: Calendar },
]

const settingsMenuItems = [
  { name: "Ekipy", href: "/ekipy", icon: Users },
  { name: "Samochody", href: "/samochody", icon: Car },
  { name: "Sprzęt", href: "/sprzet", icon: Wrench },
  { name: "Słowniki", href: "/slowniki", icon: BookOpen },
]

function NavLink({
  name,
  href,
  icon: Icon,
  isActive,
  onNavigate,
}: {
  name: string
  href: string
  icon: typeof LayoutDashboard
  isActive: boolean
  onNavigate: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition duration-200 ease-out",
        isActive
          ? "bg-muted font-medium text-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <span
        className={cn(
          "absolute -left-4 top-1/2 h-5 w-1 origin-left -translate-y-1/2 rounded-r-full bg-[var(--brand-accent)] transition-transform duration-200 ease-out",
          isActive ? "scale-100" : "scale-0",
        )}
        aria-hidden="true"
      />
      <Icon
        className={cn(
          "size-5 shrink-0 transition-colors duration-200 ease-out",
          isActive ? "text-foreground" : "text-muted-foreground/80 group-hover:text-foreground",
        )}
      />
      <span className="flex-1">{name}</span>
      <ChevronRight
        className={cn(
          "size-4 text-muted-foreground/60 transition-all duration-200 ease-out",
          isActive
            ? "translate-x-0 opacity-100"
            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
        )}
      />
    </Link>
  )
}

export function Sidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-300 md:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="flex h-[72px] shrink-0 items-center px-6">
          <Link href="/" onClick={closeMobile} className="flex items-center gap-3">
            <Image
              src="/ezpue-logo.svg"
              alt="eZPUE"
              width={96}
              height={36}
              priority
              className="h-7 w-auto"
            />
            <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Serwis
            </span>
          </Link>
        </div>

        <div className="px-5">
          <div className="h-px w-full bg-sidebar-border" />
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-5">
          <div className="space-y-1">
            <p className="px-3 pb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60">
              Główne
            </p>
            {mainMenuItems.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <NavLink
                  key={item.href}
                  name={item.name}
                  href={item.href}
                  icon={item.icon}
                  isActive={isActive}
                  onNavigate={closeMobile}
                />
              )
            })}
          </div>

          <div className="space-y-1">
            <p className="px-3 pb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60">
              Ustawienia
            </p>
            {settingsMenuItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
              return (
                <NavLink
                  key={item.href}
                  name={item.name}
                  href={item.href}
                  icon={item.icon}
                  isActive={isActive}
                  onNavigate={closeMobile}
                />
              )
            })}
          </div>
        </nav>

        <div className="px-5">
          <div className="h-px w-full bg-sidebar-border" />
        </div>

        {/* Footer profile */}
        <div className="p-4">
          <Link
            href="/ustawienia"
            onClick={closeMobile}
            className="group flex items-center gap-3 rounded-[10px] p-2 transition duration-200 ease-out hover:bg-muted"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted ring-1 ring-inset ring-border">
              <Image src="/ezpue-mark.svg" alt="" width={16} height={28} className="h-5 w-auto" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-foreground">
                ZPUE S.A.
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                Panel zarządzania
              </span>
            </span>
            <ChevronRight className="size-4 text-muted-foreground/60 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
          </Link>
        </div>
      </aside>
    </>
  )
}
