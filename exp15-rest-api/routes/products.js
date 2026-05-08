const express = require('express');

const router = express.Router();

let products = [
  {
    id: 1,
    name: 'Laptop',
    price: 55000
  },
  {
    id: 2,
    name: 'Phone',
    price: 25000
  }
];

router.get('/', (req, res) => {

  res.json(products);

});

router.get('/:id', (req, res) => {

  const id = parseInt(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {

    return res.status(404).json({
      message: 'Product Not Found'
    });
  }

  res.json(product);

});

router.post('/', (req, res) => {

  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price
  };

  products.push(newProduct);

  res.status(201).json({
    message: 'Product Added',
    product: newProduct
  });

});

router.put('/:id', (req, res) => {

  const id = parseInt(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {

    return res.status(404).json({
      message: 'Product Not Found'
    });
  }

  product.name = req.body.name;
  product.price = req.body.price;

  res.json({
    message: 'Product Updated',
    product
  });

});

router.delete('/:id', (req, res) => {

  const id = parseInt(req.params.id);

  products = products.filter(p => p.id !== id);

  res.json({
    message: 'Product Deleted'
  });

});

module.exports = router;