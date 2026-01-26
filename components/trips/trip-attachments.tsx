"use client"

import React from "react"
import ImageIcon from 'lucide-react' // Correct import
import { useState } from 'react'
import type { TripAttachment } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Plus, Trash2, FileText, FileCheck, Upload } from 'lucide-react'

interface TripAttachmentsProps {
  attachments: TripAttachment[]
  onChange: (attachments: TripAttachment[]) => void
  onAddEvent: (description: string) => void
}

const attachmentTypeConfig: Record<TripAttachment['type'], { label: string; icon: React.ElementType; color: string }> = {
  'image': { label: 'Zdjecie', icon: ImageIcon, color: 'bg-blue-100 text-blue-700' }, // Updated usage
  'document': { label: 'Dokument', icon: FileText, color: 'bg-amber-100 text-amber-700' },
  'protocol': { label: 'Protokol odbioru', icon: FileCheck, color: 'bg-green-100 text-green-700' },
}

const uploadedByConfig: Record<TripAttachment['uploadedBy'], string> = {
  'coordinator': 'Koordynator',
  'team': 'Ekipa',
}

function formatDate(timestamp: string): string {
  return new Date(timestamp).toLocaleDateString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function TripAttachments({ attachments, onChange, onAddEvent }: TripAttachmentsProps) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [newAttachment, setNewAttachment] = useState({
    name: '',
    type: 'image' as TripAttachment['type'],
    uploadedBy: 'coordinator' as TripAttachment['uploadedBy'],
  })

  const handleAddAttachment = () => {
    if (!newAttachment.name.trim()) return
    
    const attachment: TripAttachment = {
      id: `attachment-${Date.now()}`,
      name: newAttachment.name.trim(),
      type: newAttachment.type,
      url: `#placeholder-${Date.now()}`, // Placeholder URL
      uploadedBy: newAttachment.uploadedBy,
      uploadedAt: new Date().toISOString(),
    }
    
    onChange([...attachments, attachment])
    onAddEvent(`Dodano zalacznik: "${attachment.name}" (${attachmentTypeConfig[attachment.type].label})`)
    setNewAttachment({ name: '', type: 'image', uploadedBy: 'coordinator' })
    setDialogOpen(false)
  }

  const handleDeleteAttachment = (attachmentId: string) => {
    onChange(attachments.filter(a => a.id !== attachmentId))
  }

  // Grupowanie po typie
  const imageAttachments = attachments.filter(a => a.type === 'image')
  const documentAttachments = attachments.filter(a => a.type === 'document')
  const protocolAttachments = attachments.filter(a => a.type === 'protocol')

  return (
    <div className="space-y-6">
      {/* Przycisk dodawania */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogTrigger asChild>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Dodaj zalacznik
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dodaj zalacznik</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nazwa pliku</Label>
              <Input
                id="name"
                placeholder="np. Zdjecie instalacji"
                value={newAttachment.name}
                onChange={(e) => setNewAttachment(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Typ zalacznika</Label>
              <Select
                value={newAttachment.type}
                onValueChange={(value) => setNewAttachment(prev => ({ ...prev, type: value as TripAttachment['type'] }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(attachmentTypeConfig).map(([key, config]) => (
                    <SelectItem key={key} value={key}>
                      <div className="flex items-center gap-2">
                        <config.icon className="h-4 w-4" />
                        {config.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Dodane przez</Label>
              <Select
                value={newAttachment.uploadedBy}
                onValueChange={(value) => setNewAttachment(prev => ({ ...prev, uploadedBy: value as TripAttachment['uploadedBy'] }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="coordinator">Koordynator</SelectItem>
                  <SelectItem value="team">Ekipa</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Placeholder upload area */}
            <div className="border-2 border-dashed rounded-lg p-6 text-center text-muted-foreground">
              <Upload className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Przeciagnij plik lub kliknij aby wybrac</p>
              <p className="text-xs mt-1">(Funkcja uploadu w wersji demo)</p>
            </div>
            
            <Button onClick={handleAddAttachment} disabled={!newAttachment.name.trim()} className="w-full">
              Dodaj
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Lista zalacznikow */}
      {attachments.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
          <p>Brak zalacznikow</p>
          <p className="text-sm mt-1">Dodaj zdjecia z realizacji lub protokol odbioru</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Zdjecia */}
          {imageAttachments.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <ImageIcon className="h-4 w-4" /> {/* Updated usage */}
                Zdjecia ({imageAttachments.length})
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {imageAttachments.map(att => (
                  <AttachmentCard key={att.id} attachment={att} onDelete={handleDeleteAttachment} />
                ))}
              </div>
            </div>
          )}

          {/* Dokumenty */}
          {documentAttachments.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Dokumenty ({documentAttachments.length})
              </h4>
              <div className="space-y-2">
                {documentAttachments.map(att => (
                  <AttachmentCard key={att.id} attachment={att} onDelete={handleDeleteAttachment} />
                ))}
              </div>
            </div>
          )}

          {/* Protokoly */}
          {protocolAttachments.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <FileCheck className="h-4 w-4" />
                Protokoly odbioru ({protocolAttachments.length})
              </h4>
              <div className="space-y-2">
                {protocolAttachments.map(att => (
                  <AttachmentCard key={att.id} attachment={att} onDelete={handleDeleteAttachment} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function AttachmentCard({ 
  attachment, 
  onDelete 
}: { 
  attachment: TripAttachment
  onDelete: (id: string) => void 
}) {
  const config = attachmentTypeConfig[attachment.type]
  const Icon = config.icon

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border bg-background hover:bg-muted/50 transition-colors">
      <div className={`p-2 rounded-lg ${config.color}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{attachment.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="outline" className="text-xs">
            {uploadedByConfig[attachment.uploadedBy]}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {formatDate(attachment.uploadedAt)}
          </span>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0"
        onClick={() => onDelete(attachment.id)}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  )
}
