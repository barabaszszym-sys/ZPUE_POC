"use client"

import React from "react"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Order, ProductType, OrderEvent } from '@/lib/types'
import { productTypes } from '@/lib/types'
import { saveOrder } from '@/lib/local-storage'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Calendar, Upload, Send, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export function OrderForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [formData, setFormData] = useState({
    reportDate: new Date().toISOString().split('T')[0],
    clientName: '',
    orderSymbol: '',
    productType: '' as ProductType | '',
    serialNumber: '',
    installationAddress: '',
    defectDescription: '',
    contactPhone: '',
    contactEmail: '',
    acceptedCostWarning: false,
    acceptedPrivacyPolicy: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.clientName.trim()) {
      newErrors.clientName = 'Nazwa klienta jest wymagana'
    }
    if (!formData.orderSymbol.trim()) {
      newErrors.orderSymbol = 'Symbol zamowienia/faktury jest wymagany'
    }
    if (!formData.productType) {
      newErrors.productType = 'Wybierz nazwe wyrobu'
    }
    if (!formData.serialNumber.trim()) {
      newErrors.serialNumber = 'Nr fabryczny jest wymagany'
    }
    if (!formData.installationAddress.trim()) {
      newErrors.installationAddress = 'Miejsce instalacji jest wymagane'
    }
    if (!formData.defectDescription.trim()) {
      newErrors.defectDescription = 'Opis wady jest wymagany'
    }
    if (!formData.contactPhone.trim()) {
      newErrors.contactPhone = 'Telefon kontaktowy jest wymagany'
    }
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'E-mail kontaktowy jest wymagany'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Nieprawidlowy format e-mail'
    }
    if (!formData.acceptedCostWarning) {
      newErrors.acceptedCostWarning = 'Wymagana akceptacja'
    }
    if (!formData.acceptedPrivacyPolicy) {
      newErrors.acceptedPrivacyPolicy = 'Wymagana akceptacja'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)

    const createdAt = new Date().toISOString()
    
    const initialEvent: OrderEvent = {
      id: `event-${Date.now()}`,
      type: 'created',
      description: 'Zlecenie zostalo utworzone',
      timestamp: createdAt,
    }

    const order: Order = {
      id: `order-${Date.now()}`,
      reportDate: formData.reportDate,
      clientName: formData.clientName,
      orderSymbol: formData.orderSymbol,
      productType: formData.productType as ProductType,
      serialNumber: formData.serialNumber,
      installationAddress: formData.installationAddress,
      defectDescription: formData.defectDescription,
      attachments: [],
      contactPhone: formData.contactPhone,
      contactEmail: formData.contactEmail,
      acceptedCostWarning: formData.acceptedCostWarning,
      acceptedPrivacyPolicy: formData.acceptedPrivacyPolicy,
      status: 'new',
      events: [initialEvent],
      createdAt,
      updatedAt: createdAt,
    }

    saveOrder(order)
    
    // Simulate delay for UX
    await new Promise(resolve => setTimeout(resolve, 500))
    
    setIsSubmitting(false)
    router.push('/zlecenia')
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button type="button" variant="ghost" size="icon" className="bg-transparent">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <CardTitle>Nowe zgloszenie serwisowe</CardTitle>
              <CardDescription>
                Wypelnij formularz aby zglosic usterke lub problem z urzadzeniem
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Data zgłoszenia */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="reportDate">Data zgloszenia</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="reportDate"
                  type="date"
                  value={formData.reportDate}
                  onChange={(e) => setFormData({ ...formData, reportDate: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {/* Klient i Symbol zamówienia */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="clientName">Klient *</Label>
              <Input
                id="clientName"
                placeholder="Nazwa klienta"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                className={errors.clientName ? 'border-destructive' : ''}
              />
              {errors.clientName && (
                <p className="text-xs text-destructive">{errors.clientName}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="orderSymbol">Symbol zamowienia / faktury *</Label>
              <Input
                id="orderSymbol"
                placeholder="np. ZAM/2026/001"
                value={formData.orderSymbol}
                onChange={(e) => setFormData({ ...formData, orderSymbol: e.target.value })}
                className={errors.orderSymbol ? 'border-destructive' : ''}
              />
              {errors.orderSymbol && (
                <p className="text-xs text-destructive">{errors.orderSymbol}</p>
              )}
            </div>
          </div>

          {/* Nazwa wyrobu i Nr fabryczny */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="productType">Nazwa wyrobu *</Label>
              <Select
                value={formData.productType}
                onValueChange={(value) => setFormData({ ...formData, productType: value as ProductType })}
              >
                <SelectTrigger className={errors.productType ? 'border-destructive' : ''}>
                  <SelectValue placeholder="Wybierz typ wyrobu" />
                </SelectTrigger>
                <SelectContent>
                  {productTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.productType && (
                <p className="text-xs text-destructive">{errors.productType}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="serialNumber">Nr fabryczny urzadzenia *</Label>
              <Input
                id="serialNumber"
                placeholder="np. SN-2026-0001"
                value={formData.serialNumber}
                onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                className={errors.serialNumber ? 'border-destructive' : ''}
              />
              {errors.serialNumber && (
                <p className="text-xs text-destructive">{errors.serialNumber}</p>
              )}
            </div>
          </div>

          {/* Miejsce instalacji */}
          <div className="space-y-2">
            <Label htmlFor="installationAddress">Miejsce instalacji (pelen adres) *</Label>
            <Input
              id="installationAddress"
              placeholder="ul. Przykładowa 1, 00-001 Warszawa"
              value={formData.installationAddress}
              onChange={(e) => setFormData({ ...formData, installationAddress: e.target.value })}
              className={errors.installationAddress ? 'border-destructive' : ''}
            />
            {errors.installationAddress && (
              <p className="text-xs text-destructive">{errors.installationAddress}</p>
            )}
          </div>

          {/* Opis wady */}
          <div className="space-y-2">
            <Label htmlFor="defectDescription">Opis wady *</Label>
            <Textarea
              id="defectDescription"
              placeholder="Opisz szczegolowo zauwazona wade lub problem..."
              rows={4}
              value={formData.defectDescription}
              onChange={(e) => setFormData({ ...formData, defectDescription: e.target.value })}
              className={errors.defectDescription ? 'border-destructive' : ''}
            />
            {errors.defectDescription && (
              <p className="text-xs text-destructive">{errors.defectDescription}</p>
            )}
          </div>

          {/* Załączniki (placeholder) */}
          <div className="space-y-2">
            <Label>Zdjecia / Zalaczniki</Label>
            <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                Przeciagnij pliki tutaj lub kliknij aby wybrac
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                (Funkcja uploadu - placeholder)
              </p>
            </div>
          </div>

          {/* Dane kontaktowe */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Telefon kontaktowy *</Label>
              <Input
                id="contactPhone"
                type="tel"
                placeholder="+48 123 456 789"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                className={errors.contactPhone ? 'border-destructive' : ''}
              />
              {errors.contactPhone && (
                <p className="text-xs text-destructive">{errors.contactPhone}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactEmail">E-mail kontaktowy *</Label>
              <Input
                id="contactEmail"
                type="email"
                placeholder="email@example.com"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                className={errors.contactEmail ? 'border-destructive' : ''}
              />
              {errors.contactEmail && (
                <p className="text-xs text-destructive">{errors.contactEmail}</p>
              )}
            </div>
          </div>

          {/* Checkboxy */}
          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-start gap-3">
              <Checkbox
                id="acceptedCostWarning"
                checked={formData.acceptedCostWarning}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, acceptedCostWarning: checked as boolean })
                }
                className={errors.acceptedCostWarning ? 'border-destructive' : ''}
              />
              <div className="space-y-1">
                <Label htmlFor="acceptedCostWarning" className="text-sm font-normal leading-relaxed cursor-pointer">
                  W przypadku nieuzasadnionego zgloszenia reklamacyjnego (z tytulu gwarancji lub rekojmi) 
                  zglaszajacy zostanie obciazony kosztami poniesionymi przez ZPUE S.A., powstalymi w zwiazku 
                  ze zgloszeniem. *
                </Label>
                {errors.acceptedCostWarning && (
                  <p className="text-xs text-destructive">{errors.acceptedCostWarning}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="acceptedPrivacyPolicy"
                checked={formData.acceptedPrivacyPolicy}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, acceptedPrivacyPolicy: checked as boolean })
                }
                className={errors.acceptedPrivacyPolicy ? 'border-destructive' : ''}
              />
              <div className="space-y-1">
                <Label htmlFor="acceptedPrivacyPolicy" className="text-sm font-normal cursor-pointer">
                  Zapoznalem sie z{' '}
                  <a href="#" className="text-primary underline hover:no-underline">
                    zasadami przetwarzania danych osobowych
                  </a>
                  . *
                </Label>
                {errors.acceptedPrivacyPolicy && (
                  <p className="text-xs text-destructive">{errors.acceptedPrivacyPolicy}</p>
                )}
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-4 pt-4">
            <Link href="/">
              <Button type="button" variant="outline" className="bg-transparent">
                Anuluj
              </Button>
            </Link>
            <Button type="submit" disabled={isSubmitting} className="gap-2">
              {isSubmitting ? (
                <>Wysylanie...</>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Wyslij zgloszenie
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
