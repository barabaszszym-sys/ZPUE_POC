"use client"

import type { OrderRealization, RealizationType } from '@/lib/types'
import { realizationTypeConfig } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Settings, FileText, Calculator, AlertCircle } from 'lucide-react'

interface OrderRealizationCardProps {
  realization?: OrderRealization
  onManage: () => void
}

export function OrderRealizationCard({ realization, onManage }: OrderRealizationCardProps) {
  const hasRealization = realization && realization.type

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Settings className="h-4 w-4" />
          Realizacja
        </CardTitle>
        <Button size="sm" onClick={onManage} className="gap-2">
          <Settings className="h-4 w-4" />
          Zarzadzaj
        </Button>
      </CardHeader>
      <CardContent>
        {hasRealization ? (
          <div className="space-y-4">
            {/* Typ realizacji */}
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Typ</p>
              <Badge 
                className={`${realizationTypeConfig[realization.type!].bgColor} ${realizationTypeConfig[realization.type!].color} border-0`}
              >
                {realizationTypeConfig[realization.type!].label}
              </Badge>
            </div>

            {/* Zakres prac */}
            {realization.workScope && (
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <FileText className="h-3 w-3" />
                  Zakres prac
                </div>
                <p className="text-sm pl-4">{realization.workScope}</p>
              </div>
            )}

            {/* Wycena */}
            {realization.estimatedCost !== null && (
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calculator className="h-3 w-3" />
                  Wycena
                </div>
                <p className="text-sm font-semibold pl-4">
                  {realization.estimatedCost.toLocaleString('pl-PL', {
                    style: 'currency',
                    currency: 'PLN'
                  })}
                </p>
              </div>
            )}

            {/* Uwagi */}
            {realization.notes && (
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <AlertCircle className="h-3 w-3" />
                  Uwagi
                </div>
                <p className="text-sm text-muted-foreground pl-4">{realization.notes}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <Settings className="h-8 w-8 text-muted-foreground/30 mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Brak danych realizacji</p>
            <p className="text-xs text-muted-foreground">
              Kliknij "Zarzadzaj" aby okreslic typ i zakres prac
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
