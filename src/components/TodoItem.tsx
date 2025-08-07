'use client'

import { TrashIcon } from '@heroicons/react/24/outline'
import { Todo } from '@/types/todo'

interface TodoItemProps {
  todo: Todo
  onToggle: () => void
  onDelete: () => void
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onToggle()
    }
  }

  return (
    <div className="todo-item group">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          className="todo-checkbox"
          aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        
        <div
          className={`cursor-pointer flex-1 ${
            todo.completed ? 'todo-text-completed' : 'todo-text'
          }`}
          onClick={onToggle}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="button"
          aria-label={`Toggle completion for "${todo.text}"`}
        >
          {todo.text}
        </div>
      </div>
      
      <button
        onClick={onDelete}
        className="delete-button opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        aria-label={`Delete "${todo.text}"`}
        title="Delete todo"
      >
        <TrashIcon className="w-5 h-5" />
      </button>
    </div>
  )
}