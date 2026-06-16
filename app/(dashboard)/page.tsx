import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsPlaceholder } from "@/components/stats-placeholder"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Plus, Calendar, Truck, FileText, LayoutDashboard } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        title="Dashboard"
        description="Przegląd aktywności i statystyk ekip serwisowych"
        icon={LayoutDashboard}
      />
      <div className="page-enter flex-1 space-y-5 px-4 py-6 lg:px-8">
        {/* Quick actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                Zgłoszenie
              </CardTitle>
              <CardDescription>
                Zgłoś usterkę lub problem
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/zlecenia/nowe">
                <Button className="w-full gap-2">
                  <Plus className="h-4 w-4" />
                  Nowe zgłoszenie
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-primary" />
                Feedback
              </CardTitle>
              <CardDescription>
                Zbierz feedback od ekipy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <a 
                href="https://elevenlabs.io/app/talk-to?agent_id=agent_6601kfjtkdene3684wzbfy24rfs2&branch_id=agtbrch_3101kfjtkgmmfvprh16bn1qrn01d" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="w-full gap-2 bg-transparent">
                  <Plus className="h-4 w-4" />
                  Nowy feedback
                </Button>
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Planowanie
              </CardTitle>
              <CardDescription>
                Zaplanuj nowy wyjazd
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/planowanie">
                <Button variant="outline" className="w-full gap-2 bg-transparent">
                  <Plus className="h-4 w-4" />
                  Nowy wyjazd
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" />
                Wyjazdy
              </CardTitle>
              <CardDescription>
                Przeglądaj wyjazdy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/wyjazdy">
                <Button variant="outline" className="w-full gap-2 bg-transparent">
                  Lista wyjazdów
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <StatsPlaceholder />
      </div>
    </div>
  )
}
