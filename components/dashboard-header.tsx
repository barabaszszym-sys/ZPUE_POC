import type { LucideIcon } from "lucide-react"
import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface DashboardHeaderProps {
  title: string
  description?: string
  icon?: LucideIcon
  actions?: React.ReactNode
  showSearch?: boolean
}

export function DashboardHeader({
  title,
  description,
  icon: Icon,
  actions,
  showSearch = true,
}: DashboardHeaderProps) {
  return (
    <>
      <header className="flex min-h-[88px] flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between md:gap-3 lg:px-8">
        <div className="flex flex-1 items-center gap-4 lg:gap-3.5">
          {Icon && (
            <div
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-card shadow-xs ring-1 ring-inset ring-border"
              aria-hidden="true"
            >
              <Icon className="size-6 text-muted-foreground" />
            </div>
          )}
          <div className="space-y-1">
            <h1 className="text-base font-medium text-foreground lg:text-lg">
              {title}
            </h1>
            {description && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {actions}
          {showSearch && (
            <div className="relative w-full max-w-[300px] sm:w-auto">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Szukaj..." className="pl-9 pr-12 sm:w-64" />
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
                ⌘ K
              </kbd>
            </div>
          )}
          <Button
            variant="outline"
            size="icon"
            className="relative"
            aria-label="Powiadomienia"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--brand-accent)] text-[10px] font-medium text-destructive-foreground">
              3
            </span>
          </Button>
        </div>
      </header>
      <div className="px-4 lg:px-8">
        <div className="h-px w-full bg-border" />
      </div>
    </>
  )
}
