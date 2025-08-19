import React, { useEffect, useState } from "react";
import { getTodos, addTodo, updateTodo, deleteTodo } from "./api/todoService";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      console.error("❌ Error loading todos", err);
    }
  };

  const handleAdd = async () => {
    if (!newTodo.trim()) return;
    await addTodo({ title: newTodo, completed: false });
    setNewTodo("");
    loadTodos(); // ✅ reload from backend
  };

  const handleToggle = async (id, completed) => {
    await updateTodo(id, { completed: !completed });
    loadTodos(); // ✅ reload from backend
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    loadTodos(); // ✅ reload from backend
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>
      <input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Enter todo..."
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => handleToggle(todo._id, todo.completed)}
            >
              {todo.title}
            </span>
            <button onClick={() => handleDelete(todo._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
