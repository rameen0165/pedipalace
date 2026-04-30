const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Complete Shoes Database
const shoes = [
  // 🏃 RUNNING SHOES
  {
    id: 1,
    name: "Your Running Shoe",
    brand: "Your Brand", 
    price: 99.99,
    category: "Running",
    image: "/images/shoe1.jpg",    // ← Local path!
    size: ["7","8","9"],
    stock: 10,
    rating: 4.8
  },
  {
    id: 2,
    name: "Adidas Ultraboost Light",
    brand: "Adidas", 
    price: 179.99,
    category: "Running",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
    sizes: ["8", "9", "10"],
    stock: 18,
    rating: 4.9
  },

  // 👟 CASUAL SHOES
  {
    id: 3,
    name: "Vans Old Skool",
    brand: "Vans",
    price: 69.99,
    category: "Casual",
    image: "https://images.unsplash.com/photo-1543162338-89da58aba939?w=400",
    sizes: ["7", "8", "9", "10"],
    stock: 35,
    rating: 4.6
  },
  {
    id: 4,
    name: "Converse Chuck 70",
    brand: "Converse",
    price: 79.99,
    category: "Casual", 
    image: "https://images.unsplash.com/photo-1520962923138-32e2b6a1e7ef?w=400",
    sizes: ["8", "9", "10", "11"],
    stock: 42,
    rating: 4.7
  },

  // 👠 HEELS
  {
    id: 5,
    name: "Red High Heels",
    brand: "Gucci",
    price: 299.99,
    category: "Heels",
    image: "https://images.unsplash.com/photo-1606890658317-7d4e69c42611?w=400",
    sizes: ["5", "6", "7", "8"],
    stock: 12,
    rating: 4.9
  },
  {
    id: 6,
    name: "Black Stilettos",
    brand: "Jimmy Choo",
    price: 399.99,
    category: "Heels",
    image: "https://images.unsplash.com/photo-1561675809-696687a5fb48?w=400",
    sizes: ["6", "7", "8", "9"],
    stock: 8,
    rating: 4.8
  },

  // 👡 FLATS
  {
    id: 7,
    name: "Ballerina Flats",
    brand: "Chanel",
    price: 189.99,
    category: "Flats",
    image: "https://images.unsplash.com/photo-1593776154586-46229b41765d?w=400",
    sizes: ["5", "6", "7", "8"],
    stock: 30,
    rating: 4.7
  },
  {
    id: 8,
    name: "Loafers Flats",
    brand: "Tod's",
    price: 249.99,
    category: "Flats",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400",
    sizes: ["7", "8", "9"],
    stock: 22,
    rating: 4.6
  }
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