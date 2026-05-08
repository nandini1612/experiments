const express = require('express');
const path = require('path');

const app = express();

const PORT = 3000;

app.use(express.json());

app.use(express.static('public'));

let users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@gmail.com'
  },
  {
    id: 2,
    name: 'Alice Smith',
    email: 'alice@gmail.com'
  }
];

app.get('/api/users', (req, res) => {

  res.json(users);

});

app.post('/api/users', (req, res) => {

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };

  users.push(newUser);

  res.json({
    message: 'User Added',
    user: newUser
  });

});

app.put('/api/users/:id', (req, res) => {

  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {

    return res.status(404).json({
      message: 'User Not Found'
    });
  }

  user.name = req.body.name;
  user.email = req.body.email;

  res.json({
    message: 'User Updated',
    user
  });

});

app.delete('/api/users/:id', (req, res) => {

  const id = parseInt(req.params.id);

  users = users.filter(u => u.id !== id);

  res.json({
    message: 'User Deleted'
  });

});

app.listen(PORT, () => {

  console.log(`Server running on http://localhost:${PORT}`);

});