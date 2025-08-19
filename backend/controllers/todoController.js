import Todo from "../models/Todo.js";

// Get all todos
export const getTodos = async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
};

// Add new todo
export const addTodo = async (req, res) => {
  const { title } = req.body;
  const newTodo = new Todo({ title });
  await newTodo.save();
  res.json(newTodo);
};

// Update todo
export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  const updatedTodo = await Todo.findByIdAndUpdate(
    id,
    { completed },
    { new: true }
  );
  res.json(updatedTodo);
};

// Delete todo
export const deleteTodo = async (req, res) => {
  const { id } = req.params;
  await Todo.findByIdAndDelete(id);
  res.json({ message: "Todo deleted!" });
};
