const express = require('express');
const app = express();
const PORT = 3000;

let tasks = [];
let nextId = 1;


app.use(express.json());
app.get('/', (req, res) => {
  res.status(200).send('API running! ');
});

// GET: tasks list
app.get('/tasks/list', (req, res) => {
  res.json({ tasks });
});

// POST: new task
app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Task title cannot be empty' });
  }
  const task = { id: nextId++, title: title.trim(), done: false };
  tasks.push(task);
  res.status(201).json({ message: 'Task added successfully', task });
});

// DELETE: remove task
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });

  const removedTask = tasks.splice(index, 1)[0];
  res.json({ message: 'Task removed', task: removedTask });
});

// PUT: Mark as done
app.put('/tasks/:id/done', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  task.done = true;
  res.json({ message: 'Task marked as done', task });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
