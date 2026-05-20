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
    name: "Black Running Shoe",
    brand: "pedipalace", 
    price: 5500,
    category: "Runners",
    image: "/images/shoe1.jpg",    // ← Local path!
    gender: "Men",
    size: ["7","8","9"],
    stock: 10,
    rating: 4.8
  },
  {
    id: 2,
    name: "Blue runners",
    brand: "pedipalace",
    price: 6000,
    category: "Runners",
    image: "/images/shoe2.jpg",
    gender: "Men",
    sizes: ["8", "9", "10"],
    stock: 18,
    rating: 4.9
  },

  // 👟 CASUAL SHOES
  {
    id: 3,
    name: "Brown loafers",
    brand: "pedipalace",
    price: 4500,
    category: "Men Casual",
    image: "/images/shoe3.jpg",
    gender: "Men",
    sizes: ["7", "8", "9", "10"],
    stock: 35,
    rating: 4.6
  },
  {
    id: 4,
    name: "formal men's shoes",
    brand: "pedipalace",
    price: 5000,
    category: "Men Casual", 
    image: "/images/shoe4.jpg",
    gender: "Men",
    sizes: ["8", "9", "10", "11"],
    stock: 42,
    rating: 4.7
  },
  // Men FLATS
  {
    id: 5,
    name: "Black Flats",
    brand: "pedipalace",
    price: 3500, 
    category: "Men flats",
    image: "/images/men flat 1.jpg",
    sizes: ["7", "8", "9"],
    gender: "Men",
    stock: 22,
    rating: 4.6
  },
  {
    id: 6,
    name: "Brown leather Flats",
    brand: "pedipalace",
    price: 3500, 
    category: "Men flats",
    image: "/images/men flat 2.jpg",
    sizes: ["7", "8", "9"],
    gender: "Men",
    stock: 22,
    rating: 4.6
  },
  {
    id: 7,
    name: "Brown cross Flats",
    brand: "pedipalace",
    price: 3500, 
    category: "Men flats",
    image: "/images/men flat 3.jpg",
    sizes: ["7", "8", "9"],
    gender: "Men",
    stock: 22,
    rating: 4.6
  },
  

  // 👠 HEELS
  {
    id: 8,
    name: "Beige block Heels",
    brand: "pedipalace",
    price: 4000,
    category: "Heels",
    image: "/images/heel 1.jpg",
    gender: "Women",
    sizes: ["5", "6", "7", "8"],
    stock: 12,
    rating: 4.9
  },
  {
    id: 9,
    name: "Transparent golden heels",
    brand: "pedipalace",
    price: 4500,
    category: "Heels",
    image: "/images/heel2.jpg",
    sizes: ["6", "7", "8", "9"],
    stock: 8,
    rating: 4.8
  },

  
  {
    id: 10,
    name: "Silver Heels",
    brand: "pedipalace",
    price: 4999,
    category: "Heels",
    image: "/images/heel3.jpg",
    gender: "Women",
    sizes: ["5", "6", "7", "8"],
    stock: 30,
    rating: 4.7
  },
  {
    id: 11,
    name: "Pink flower heels",
    brand: "pedipalace",
    price: 4999, 
    category: "Heels",
    image: "/images/heel4.jpg",
    gender: "Women",
    sizes: ["7", "8", "9"],
    stock: 22,
    rating: 4.6
  },
  // 👡 FLATS
  {
    id: 12,
    name: "Pumps",
    brand: "pedipalace",
    price: 3500, 
    category: "Women flats",
    image: "/images/flat1.jpg",
    gender: "Women",
    sizes: ["7", "8", "9"],
    stock: 22,
    rating: 4.6
  },
  {
    id: 13,
    name: "Pink Flats",
    brand: "pedipalace",
    price: 3500, 
    category: "Womenflats",
    image: "/images/flat2.jpg",
    gender: "Women",
    sizes: ["7", "8", "9"],
    stock: 22,
    rating: 4.6
  },
  {
    id: 14,
    name: "Green Flats",
    brand: "pedipalace",
    price: 3500, 
    category: "Womenflats",
    image: "/images/flat3.jpg",
    gender: "Women",
    sizes: ["7", "8", "9"],
    stock: 22,
    rating: 4.6
  },
  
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