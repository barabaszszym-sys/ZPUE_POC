"use client"

import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { mockTeams } from "@/lib/mock-data"

export default function AplikacjaEkipyPage() {
  const [selectedTeamId, setSelectedTeamId] = useState(mockTeams[0]?.id || "")

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-2xl font-bold text-foreground">Podglad aplikacji mobilnej</h1>
        <p className="text-sm text-muted-foreground">Symulacja widoku aplikacji dla ekipy serwisowej</p>
      </div>

      <div className="flex items-center gap-3">
        <Label htmlFor="team-select" className="text-sm font-medium">Wybierz ekipe:</Label>
        <Select value={selectedTeamId} onValueChange={setSelectedTeamId}>
          <SelectTrigger id="team-select" className="w-[200px]">
            <SelectValue placeholder="Wybierz ekipe" />
          </SelectTrigger>
          <SelectContent>
            {mockTeams.map((team) => (
              <SelectItem key={team.id} value={team.id}>
                <div className="flex items-center gap-2">
                  <div 
                    className="h-3 w-3 rounded-full" 
                    style={{ backgroundColor: team.color }} 
                  />
                  {team.name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* iPhone Frame */}
      <div className="relative">
        {/* iPhone outer frame */}
        <div className="relative rounded-[3rem] bg-[#1a1a1a] p-3 shadow-2xl">
          {/* Dynamic Island */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
            <div className="h-[30px] w-[100px] rounded-full bg-black" />
          </div>
          
          {/* Screen bezel */}
          <div className="rounded-[2.5rem] bg-black p-[2px]">
            {/* Screen */}
            <div className="relative h-[700px] w-[340px] overflow-hidden rounded-[2.4rem] bg-background">
              <iframe
                src={`/mobile?teamId=${selectedTeamId}`}
                className="h-full w-full border-0"
                title="Aplikacja ekipy"
              />
            </div>
          </div>
        </div>
        
        {/* Side buttons */}
        <div className="absolute -right-[3px] top-32 h-12 w-[3px] rounded-l bg-[#2a2a2a]" />
        <div className="absolute -left-[3px] top-28 h-8 w-[3px] rounded-r bg-[#2a2a2a]" />
        <div className="absolute -left-[3px] top-40 h-16 w-[3px] rounded-r bg-[#2a2a2a]" />
        <div className="absolute -left-[3px] top-60 h-16 w-[3px] rounded-r bg-[#2a2a2a]" />
      </div>
    </div>
  )
}
