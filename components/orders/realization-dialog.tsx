"use client"

import { useState, useEffect } from 'react'
import type { OrderRealization, RealizationType, RealizationCost } from '@/lib/types'
import { realizationTypeConfig } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from '@/components/ui/table'
import { Plus, Trash2 } from 'lucide-react'

interface RealizationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  realization?: OrderRealization
  onSave: (realization: OrderRealization) => void
}

export function RealizationDialog({ 
  open, 
  onOpenChange, 
  realization, 
  onSave 
}: RealizationDialogProps) {
  const [type, setType] = useState<RealizationType | ''>('')
  const [costs, setCosts] = useState<RealizationCost[]>([])
  const [newCostName, setNewCostName] = useState('')
  const [newCostPrice, setNewCostPrice] = useState('')

  // Inicjalizuj dane przy otwarciu
  useEffect(() => {
    if (open) {
      setType(realization?.type || '')
      setCosts(realization?.costs || [])
      setNewCostName('')
      setNewCostPrice('')
    }
  }, [open, realization])

  const totalCost = costs.reduce((sum, cost) => sum + cost.price, 0)

  const handleAddCost = () => {
    if (!newCostName.trim() || !newCostPrice) return
    
    const newCost: RealizationCost = {
      id: `cost-${Date.now()}`,
      name: newCostName.trim(),
      price: parseFloat(newCostPrice) || 0
    }
    
    setCosts([...costs, newCost])
    setNewCostName('')
    setNewCostPrice('')
  }

  const handleRemoveCost = (id: string) => {
    setCosts(costs.filter(c => c.id !== id))
  }

  const handleSave = () => {
    const updatedRealization: OrderRealization = {
      type: type as RealizationType || null,
      costs,
      workScope: realization?.workScope || '',
      estimatedCost: totalCost,
      notes: realization?.notes || ''
    }
    onSave(updatedRealization)
    onOpenChange(false)
  }

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pl-PL', {
      style: 'currency',
      currency: 'PLN'
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Zarzadzanie realizacja</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Klasyfikacja */}
          <div className="space-y-2">
            <Label htmlFor="type">Klasyfikacja zgloszenia</Label>
            <Select value={type} onValueChange={(v) => setType(v as RealizationType)}>
              <SelectTrigger id="type">
                <SelectValue placeholder="Wybierz klasyfikacje..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="warranty">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    Reklamacja (gwarancja)
                  </div>
                </SelectItem>
                <SelectItem value="paid">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    Prace dodatkowe (platne)
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tabela kosztów */}
          <div className="space-y-3">
            <Label>Koszty</Label>
            
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[60%]">Nazwa</TableHead>
                    <TableHead className="text-right">Cena</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center text-muted-foreground py-6">
                        Brak dodanych kosztow
                      </TableCell>
                    </TableRow>
                  ) : (
                    costs.map((cost) => (
                      <TableRow key={cost.id}>
                        <TableCell className="font-medium">{cost.name}</TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(cost.price)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleRemoveCost(cost.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
                {costs.length > 0 && (
                  <TableFooter>
                    <TableRow>
                      <TableCell className="font-semibold">Suma</TableCell>
                      <TableCell className="text-right font-bold text-lg">
                        {formatCurrency(totalCost)}
                      </TableCell>
                      <TableCell></TableCell>
                    </TableRow>
                  </TableFooter>
                )}
              </Table>
            </div>

            {/* Formularz dodawania kosztu */}
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder="Nazwa kosztu..."
                  value={newCostName}
                  onChange={(e) => setNewCostName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddCost()
                    }
                  }}
                />
              </div>
              <div className="w-32">
                <Input
                  type="number"
                  placeholder="Cena"
                  value={newCostPrice}
                  onChange={(e) => setNewCostPrice(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddCost()
                    }
                  }}
                />
              </div>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleAddCost}
                disabled={!newCostName.trim() || !newCostPrice}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Podsumowanie */}
          {costs.length > 0 && (
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Laczny koszt realizacji:</span>
                <span className="text-xl font-bold">{formatCurrency(totalCost)}</span>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Anuluj
          </Button>
          <Button onClick={handleSave}>
            Zapisz
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
