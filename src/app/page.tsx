import TodoApp from '@/components/TodoApp'

export default function Home() {
  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Todo App
          </h1>
          <p className="text-gray-600">
            Stay organized and get things done
          </p>
        </div>
        <TodoApp />
      </div>
    </main>
  )
}