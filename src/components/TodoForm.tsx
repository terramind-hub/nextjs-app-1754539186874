'use client'

import { useState, FormEvent } from 'react'
import { PlusIcon } from '@heroicons/react/24/outline'

interface TodoFormProps {
  onAddTodo: (text: string) => void
}

export default function TodoForm({ onAddTodo }: TodoFormProps) {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    if (!input.trim()) {
      setError('Please enter a todo item')
      return
    }
    
    if (input.trim().length > 200) {
      setError('Todo item is too long (max 200 characters)')
      return
    }
    
    onAddTodo(input)
    setInput('')
    setError('')
  }

  const handleInputChange = (value: string) => {
    setInput(value)
    if (error) setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="What needs to be done?"
          className={`todo-input ${error ? 'border-red-300 focus:ring-red-500' : ''}`}
          maxLength={200}
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="todo-button flex items-center gap-2 shrink-0"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Add Todo</span>
        </button>
      </div>
      
      {error && (
        <div className="text-red-500 text-sm px-1">
          {error}
        </div>
      )}
      
      <div className="text-gray-500 text-xs px-1">
        {input.length}/200 characters
      </div>
    </form>
  )
}