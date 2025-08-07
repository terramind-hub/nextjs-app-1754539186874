export interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt: Date
}

export type TodoFilter = 'all' | 'active' | 'completed'

export interface TodoStats {
  total: number
  completed: number
  active: number
}