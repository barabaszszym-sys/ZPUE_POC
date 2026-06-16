"use client"

import Link from "next/link"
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
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface NavItem {
  name: string
  href: string
  icon: LucideIcon
}

const mainMenuItems: NavItem[] = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Zlecenia", href: "/zlecenia", icon: ClipboardList },
  { name: "Wyjazdy", href: "/wyjazdy", icon: Truck },
  { name: "Planowanie", href: "/planowanie", icon: Calendar },
]

const resourceMenuItems: NavItem[] = [
  { name: "Ekipy", href: "/ekipy", icon: Users },
  { name: "Samochody", href: "/samochody", icon: Car },
  { name: "Sprzęt", href: "/sprzet", icon: Wrench },
  { name: "Słowniki", href: "/slowniki", icon: BookOpen },
]

function NavLink({
  item,
  isActive,
  onNavigate,
}: {
  item: NavItem
  isActive: boolean
  onNavigate: () => void
}) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "group relative flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-2 py-2 text-sm transition duration-200 ease-out lg:justify-start lg:px-3",
        isActive
          ? "bg-muted text-foreground font-medium"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <span
        className={cn(
          "absolute -left-2 top-1/2 hidden h-5 w-1 origin-left -translate-y-1/2 rounded-r-full bg-[var(--brand-accent)] transition-transform duration-200 ease-out lg:block lg:-left-3",
          isActive ? "scale-100" : "scale-0",
        )}
        aria-hidden="true"
      />
      <item.icon
        className={cn(
          "size-5 shrink-0 transition-colors duration-200 ease-out",
          isActive
            ? "text-primary"
            : "text-muted-foreground/80 group-hover:text-foreground",
        )}
      />
      <span className="hidden flex-1 lg:inline">{item.name}</span>
      <ChevronRight
        className={cn(
          "hidden size-4 text-muted-foreground/60 transition-all duration-200 ease-out lg:block",
          isActive
            ? "translate-x-0 opacity-100"
            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
        )}
        aria-hidden="true"
      />
    </Link>
  )
}

export function Sidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMobile = () => setMobileOpen(false)
  const isItemActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/")

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed left-4 top-4 z-50 md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
      >
        {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-300 md:w-16 md:translate-x-0 lg:w-[272px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="flex h-[72px] items-center gap-3 px-5 md:justify-center lg:justify-start">
          <img
            src="/ezpue-mark.svg"
            alt=""
            className="hidden h-8 w-auto md:block lg:hidden"
            aria-hidden="true"
          />
          <div className="flex items-center gap-3 md:hidden lg:flex">
            <img src="/ezpue-logo.svg" alt="eZPUE" className="h-9 w-auto" />
            <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Serwis
            </span>
          </div>
        </div>

        <div className="px-5">
          <div className="h-px w-full bg-sidebar-border" />
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5">
          <div className="flex flex-col gap-1">
            <p className="hidden px-3 pb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60 lg:block">
              Operacje
            </p>
            {mainMenuItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                isActive={isItemActive(item.href)}
                onNavigate={closeMobile}
              />
            ))}
          </div>

          <div className="flex flex-col gap-1">
            <p className="hidden px-3 pb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60 lg:block">
              Zasoby
            </p>
            {resourceMenuItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                isActive={isItemActive(item.href)}
                onNavigate={closeMobile}
              />
            ))}
          </div>
        </nav>

        <div className="px-5">
          <div className="h-px w-full bg-sidebar-border" />
        </div>

        {/* Profile footer */}
        <div className="p-3">
          <Link
            href="/ustawienia"
            onClick={closeMobile}
            className="group flex items-center gap-3 rounded-[10px] p-2 transition duration-200 ease-out hover:bg-muted md:justify-center lg:justify-start"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium text-foreground ring-1 ring-inset ring-border">
              MK
            </span>
            <span className="hidden min-w-0 flex-1 md:hidden lg:block">
              <span className="block truncate text-sm font-medium text-foreground">
                Marek Kowalski
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                Koordynator serwisu
              </span>
            </span>
            <ChevronRight
              className="hidden size-4 text-muted-foreground/60 transition-transform duration-200 ease-out group-hover:translate-x-0.5 lg:block"
              aria-hidden="true"
            />
          </Link>
        </div>
      </aside>
    </>
  )
}
