"use client"

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import type { Order, OrderStatus, ProductType } from '@/lib/types'
import { orderStatusConfig, productTypes } from '@/lib/types'
import { getOrders } from '@/lib/local-storage'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Search, Filter, X, Plus, Eye } from 'lucide-react'

export function OrderTable() {
  const [orders, setOrders] = useState<Order[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('')
  const [filterProduct, setFilterProduct] = useState<string>('')

  useEffect(() => {
    const loadOrders = () => {
      const data = getOrders()
      // Sort by date descending (newest first)
      data.sort((a, b) => new Date(b.reportDate).getTime() - new Date(a.reportDate).getTime())
      setOrders(data)
    }
    loadOrders()
  }, [])

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          order.id.toLowerCase().includes(query) ||
          order.clientName.toLowerCase().includes(query) ||
          order.orderSymbol.toLowerCase().includes(query) ||
          order.installationAddress.toLowerCase().includes(query) ||
          order.productType.toLowerCase().includes(query)
        
        if (!matchesSearch) return false
      }

      // Status filter
      if (filterStatus && order.status !== filterStatus) {
        return false
      }

      // Product filter
      if (filterProduct && order.productType !== filterProduct) {
        return false
      }

      return true
    })
  }, [orders, searchQuery, filterStatus, filterProduct])

  const hasActiveFilters = searchQuery || filterStatus || filterProduct

  const clearFilters = () => {
    setSearchQuery('')
    setFilterStatus('')
    setFilterProduct('')
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    })
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + '...'
  }

  return (
    <div className="space-y-4">
      {/* Header with search and add button */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Szukaj po ID, kliencie, symbolu, adresie..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Link href="/zlecenia/nowe">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nowe zgloszenie
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium text-sm">Filtry</span>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3 mr-1" />
                Wyczysc filtry
              </Button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Status filter */}
            <div className="space-y-2">
              <Label htmlFor="filter-status" className="text-xs">Status</Label>
              <Select value={filterStatus} onValueChange={(val) => setFilterStatus(val === 'all' ? '' : val)}>
                <SelectTrigger id="filter-status" className="h-9">
                  <SelectValue placeholder="Wszystkie statusy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszystkie statusy</SelectItem>
                  {Object.entries(orderStatusConfig).map(([key, config]) => (
                    <SelectItem key={key} value={key}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Product type filter */}
            <div className="space-y-2">
              <Label htmlFor="filter-product" className="text-xs">Typ wyrobu</Label>
              <Select value={filterProduct} onValueChange={(val) => setFilterProduct(val === 'all' ? '' : val)}>
                <SelectTrigger id="filter-product" className="h-9">
                  <SelectValue placeholder="Wszystkie wyroby" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszystkie wyroby</SelectItem>
                  {productTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {truncateText(type, 40)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-t">
              <p className="text-xs text-muted-foreground">
                Znaleziono <span className="font-medium text-foreground">{filteredOrders.length}</span> zlecen
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-3 mb-4">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="font-medium mb-1">Brak zlecen</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {hasActiveFilters 
                  ? 'Nie znaleziono zlecen pasujacych do filtrow'
                  : 'Nie ma jeszcze zadnych zlecen w systemie'
                }
              </p>
              {!hasActiveFilters && (
                <Link href="/zlecenia/nowe">
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Dodaj pierwsze zgloszenie
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">ID zlecenia</TableHead>
                  <TableHead className="w-[110px]">Data zgloszenia</TableHead>
                  <TableHead className="w-[120px]">Status</TableHead>
                  <TableHead>Nazwa wyrobu</TableHead>
                  <TableHead className="w-[140px]">Symbol zamowienia</TableHead>
                  <TableHead>Lokalizacja</TableHead>
                  <TableHead className="w-[80px] text-right">Akcje</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => {
                  const statusConfig = orderStatusConfig[order.status]
                  return (
                    <TableRow 
                      key={order.id} 
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => window.location.href = `/zlecenia/${order.id}`}
                    >
                      <TableCell className="font-mono text-xs">
                        {order.id.slice(0, 12)}...
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(order.reportDate)}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant="secondary" 
                          className={`${statusConfig.bgColor} ${statusConfig.color} border-0`}
                        >
                          {statusConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {truncateText(order.productType, 35)}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {order.orderSymbol || '-'}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {truncateText(order.installationAddress, 40)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href={`/zlecenia/${order.id}`} onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">Zobacz szczegoly</span>
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      {orders.length > 0 && (
        <div className="text-xs text-muted-foreground text-right">
          Lacznie: {orders.length} zlecen
        </div>
      )}
    </div>
  )
}
