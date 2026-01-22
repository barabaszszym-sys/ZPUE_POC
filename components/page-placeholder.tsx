import { Card, CardContent } from "@/components/ui/card"
import { Construction } from "lucide-react"

interface PagePlaceholderProps {
  title: string
  description?: string
}

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-16">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Construction className="h-8 w-8 text-muted-foreground" />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{title}</h2>
        {description && (
          <p className="mt-2 max-w-md text-center text-sm text-muted-foreground">
            {description}
          </p>
        )}
        <p className="mt-4 text-xs text-muted-foreground">
          Ta sekcja jest w trakcie rozwoju
        </p>
      </CardContent>
    </Card>
  )
}
