const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json()); // For parsing JSON bodies

let todos = [];

// ✅ Home Route
app.get("/", (req, res) => {
  res.send("Welcome to the To-Do App API 🚀");
});

// ✅ Get all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// ✅ Add a new todo
app.post("/todos", (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ message: "Task is required" });
  }
  todos.push({ id: todos.length + 1, task });
  res.status(201).json({ message: "Task added successfully!", todos });
});

// ✅ Delete a todo by ID
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  res.json({ message: `Deleted task ${id}`, todos });
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
