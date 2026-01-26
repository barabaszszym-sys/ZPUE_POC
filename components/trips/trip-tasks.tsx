"use client"

import { useState } from 'react'
import type { TripTask } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Trash2 } from 'lucide-react'

interface TripTasksProps {
  tasks: TripTask[]
  onChange: (tasks: TripTask[]) => void
  onAddEvent: (description: string) => void
  onCompleteEvent: (description: string) => void
}

export function TripTasks({ tasks, onChange, onAddEvent, onCompleteEvent }: TripTasksProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return
    
    const newTask: TripTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    }
    
    onChange([...tasks, newTask])
    onAddEvent(`Dodano zadanie: "${newTask.title}"`)
    setNewTaskTitle('')
  }

  const handleToggleTask = (taskId: string) => {
    const updated = tasks.map(task => {
      if (task.id === taskId) {
        const completed = !task.completed
        if (completed) {
          onCompleteEvent(`Wykonano zadanie: "${task.title}"`)
        }
        return {
          ...task,
          completed,
          completedAt: completed ? new Date().toISOString() : undefined
        }
      }
      return task
    })
    onChange(updated)
  }

  const handleDeleteTask = (taskId: string) => {
    onChange(tasks.filter(t => t.id !== taskId))
  }

  const completedCount = tasks.filter(t => t.completed).length
  const totalCount = tasks.length

  return (
    <div className="space-y-4">
      {/* Dodawanie zadania */}
      <div className="flex gap-2">
        <Input
          placeholder="Dodaj nowe zadanie..."
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
        />
        <Button onClick={handleAddTask} disabled={!newTaskTitle.trim()}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Podsumowanie */}
      {totalCount > 0 && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Wykonano: {completedCount} / {totalCount}</span>
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 transition-all duration-300"
              style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}

      {/* Lista zadan */}
      {tasks.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <p>Brak zadan do wykonania</p>
          <p className="text-sm mt-1">Dodaj pierwsze zadanie powyzej</p>
        </div>
      ) : (
        <div className="space-y-2">
          {tasks.map(task => (
            <div 
              key={task.id} 
              className={`flex items-center gap-3 p-3 rounded-lg border ${
                task.completed ? 'bg-muted/50' : 'bg-background'
              }`}
            >
              <Checkbox
                id={task.id}
                checked={task.completed}
                onCheckedChange={() => handleToggleTask(task.id)}
              />
              <label 
                htmlFor={task.id}
                className={`flex-1 text-sm cursor-pointer ${
                  task.completed ? 'line-through text-muted-foreground' : ''
                }`}
              >
                {task.title}
              </label>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={() => handleDeleteTask(task.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
