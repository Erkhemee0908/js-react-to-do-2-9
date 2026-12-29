import { useEffect, useState } from 'react';
import type { Filter, Todo } from '@/types';

const STORAGE_KEY = 'todos-2-9';
const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';
const CURRENT_USER_ID = 10;

function loadTodos(): Todo[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(saved)) return [];

    return saved.map((todo: Todo) => ({
      ...todo,
      createdAt: new Date(todo.createdAt ?? Date.now()),
    }));
  } catch {
    return [];
  }
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<Filter>('all');
  // Read on the first render, before any effect can write to storage
  const [isReady, setIsReady] = useState(
    () => localStorage.getItem(STORAGE_KEY) !== null,
  );

  useEffect(() => {
    if (isReady) return;

    const controller = new AbortController();

    fetch(TODOS_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data: Omit<Todo, 'createdAt'>[]) => {
        const createdAt = new Date();
        const serverTodos = data.map((todo) => ({ ...todo, createdAt }));
        const maxId = Math.max(0, ...serverTodos.map((todo) => todo.id));

        // Keep tasks added while loading, and give them unique ids
        setTodos((prev) => [
          ...serverTodos,
          ...prev.map((todo, index) => ({ ...todo, id: maxId + index + 1 })),
        ]);
        setIsReady(true);
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error('Could not load todos:', error);
        }
      });

    return () => controller.abort();
  }, [isReady]);

  useEffect(() => {
    if (!isReady) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, isReady]);

  const addTodo = (title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;

    setTodos((prev) => [
      ...prev,
      {
        userId: CURRENT_USER_ID,
        id: Math.max(0, ...prev.map((todo) => todo.id)) + 1,
        title: trimmed,
        completed: false,
        createdAt: new Date(),
      },
    ]);
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const editTodo = (id: number, title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;

    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, title: trimmed } : todo)),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;

  return {
    todos,
    visibleTodos,
    activeCount,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
    clearCompleted,
  };
}
