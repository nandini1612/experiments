const express = require('express');

const productRoutes = require('./routes/products');

const app = express();

const PORT = 3000;

app.use(express.json());

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {

  res.send(`
    <h1>REST API using Express.js</h1>
    <p>API is running successfully</p>
  `);

});

app.listen(PORT, () => {

  console.log(`Server running on http://localhost:${PORT}`);

});

// Open all:
// http://localhost:3000/api/products 
// GET Product By ID
// http://localhost:3000/api/products/1


// # STEP 1 — Clone repository
// git clone https://github.com/yourusername/web-lab-experiments.git

// # STEP 2 — Open project folder
// cd web-lab-experiments/exp15-rest-api

// # STEP 3 — Install dependencies
// npm install
// npm install express

// # STEP 4 — Start Express server
// node server.js

// # OR
// npm start

// # STEP 5 — Open browser
// # http://localhost:3000