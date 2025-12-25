const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Complete Shoes Database
const shoes = [
  {id:1,name:'Nike Air Max 270',brand:'Nike',price:129.99,category:'Running',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&fit=crop',sizes:['7','8','9','10'],stock:50,rating:4.8},
  {id:2,name:'Adidas Ultraboost 22',brand:'Adidas',price:189.99,category:'Running',image:'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&fit=crop',sizes:['8','9','10','11'],stock:30,rating:4.9},
  {id:3,name:'Puma RS-X3',brand:'Puma',price:99.99,category:'Casual',image:'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&fit=crop',sizes:['9','10','11'],stock:45,rating:4.6},
  {id:4,name:'New Balance 574',brand:'New Balance',price:79.99,category:'Casual',image:'https://images.unsplash.com/photo-1562183241-b937e1de9e68?w=400&fit=crop',sizes:['7','8','9'],stock:60,rating:4.7},
  {id:5,name:'Jordan 1 High',brand:'Jordan',price:169.99,category:'Basketball',image:'https://images.unsplash.com/photo-1606890658317-7d4e69c42611?w=400&fit=crop',sizes:['8','9','10'],stock:25,rating:4.9},
  {id:6,name:'Vans Old Skool',brand:'Vans',price:64.99,category:'Skate',image:'https://images.unsplash.com/photo-1543162338-89da58aba939?w=400&fit=crop',sizes:['7','8','9','10'],stock:80,rating:4.5}
];

let cart = [];

// Routes
app.get('/api/shoes', (req, res) => {
  const {category, search} = req.query;
  let filtered = shoes;
  
  if (category) filtered = filtered.filter(s => s.category === category);
  if (search) filtered = filtered.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  
  res.json(filtered);
});

app.get('/api/shoes/:id', (req, res) => {
  const shoe = shoes.find(s => s.id == req.params.id);
  res.json(shoe || {error: 'Not found'});
});

app.get('/api/cart', (req, res) => res.json(cart));

app.post('/api/cart/add', (req, res) => {
  cart.push({...req.body, id: Date.now()});
  res.json({success: true, cart, total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)});
});

app.delete('/api/cart/:id', (req, res) => {
  cart = cart.filter(item => item.id != req.params.id);
  res.json({success: true, cart});
});

app.post('/api/checkout', (req, res) => {
  console.log('🧾 NEW ORDER:', req.body);
  cart = []; // Clear cart
  res.json({success: true, orderId: 'ORD-'+Date.now()});
});

// Pages
app.get('*', (req, res) => {
  const page = req.path.slice(1) || 'index.html';
  res.sendFile(path.join(__dirname, 'public', page));
});

app.listen(3000, () => console.log('🚀 PediPalace: http://localhost:3000'));