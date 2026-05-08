const express = require('express');
const path = require('path');

const app = express();

const PORT = 3000;

app.use(express.json());

app.use(express.static('public'));

const users = [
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

app.get('/', (req, res) => {

  res.sendFile(path.join(__dirname, 'public', 'index.html'));

});

app.get('/api/users', (req, res) => {

  res.json(users);

});

app.get('/about', (req, res) => {

  res.send('<h1>About Page</h1><p>Node.js Web Server Experiment</p>');

});

app.post('/login', (req, res) => {

  const { email, password } = req.body;

  if (
    email === 'admin@gmail.com' &&
    password === '1234'
  ) {

    res.json({
      success: true,
      message: 'Login Successful'
    });

  } else {

    res.json({
      success: false,
      message: 'Invalid Credentials'
    });

  }
});

app.listen(PORT, () => {

  console.log(`Server running on http://localhost:${PORT}`);

});