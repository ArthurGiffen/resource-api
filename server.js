const express = require('express');

const app = express();
const PORT = 3000;

let resources = [
  { id: 1, title: 'Sample resource', description: 'This is a seeded example item', completed: false }
];

let nextId = 2;

app.use(express.json());

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(timestamp + ' ' + req.method + ' ' + req.url);
  next();
});

app.get('/api/resources', (req, res) => {
  res.json(resources);
});

app.get('/api/resources/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const resource = resources.find(r => r.id === id);
  res.json(resource);
});

app.post('/api/resources', (req, res) => {
  const newResource = req.body;
  newResource.id = nextId;
  nextId++;
  resources.push(newResource);
  res.status(201).json(newResource);
});

app.put('/api/resources/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = resources.findIndex(r => r.id === id);
  resources[index] = { ...resources[index], ...req.body };
  res.json(resources[index]);
});

app.delete('/api/resources/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = resources.findIndex(r => r.id === id);
  resources.splice(index, 1);
  res.json({ message: 'deleted' });
});

app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
