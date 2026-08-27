import { useState } from 'react'
import { AddTodoForm } from './components/AddTodoForm'
import { TodoList } from './components/TodoList'
import type { Todo } from './types'
import './App.css'

function createTodo(title: string): Todo {
  return {
    id: crypto.randomUUID(),
    title,
    completed: false,
  }
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([])

  function addTodo(title: string) {
    setTodos((current) => [...current, createTodo(title)])
  }

  function toggleTodo(id: string) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id: string) {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  return (
    <main className="app">
      <h1>To-Do</h1>
      <AddTodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </main>
  )
}

export { createTodo }
