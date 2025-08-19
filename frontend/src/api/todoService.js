import axios from "axios";

const API_URL = "/todos";

// Get all todos
export const getTodos = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Add new todo
export const addTodo = async (todo) => {
  const res = await axios.post(API_URL, todo);
  return res.data;
};

// Update todo
export const updateTodo = async (id, updates) => {
  const res = await axios.put(`${API_URL}/${id}`, updates);
  return res.data;
};

// Delete todo
export const deleteTodo = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
