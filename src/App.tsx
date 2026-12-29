import '@/App.css';
import Footer from '@components/Footer';
import Header from '@components/Header';

import { TaskList } from '@components/TaskList';
import { useTodos } from '@/hooks/useTodos';

function App() {
  const {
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
  } = useTodos();
  return (
    <section className="todoapp">
      <Header onAdd={addTodo} />

      {todos.length > 0 && (
        <section className="main">
          <TaskList
            todos={visibleTodos}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onDelete={deleteTodo}
          />
          <Footer
            activeCount={activeCount}
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
          />
        </section>
      )}
    </section>
  );
}

export default App;
