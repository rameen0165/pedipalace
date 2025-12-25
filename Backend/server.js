const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Sample shoes data
const shoesData = {
  shoes: [
    {
      id: 1,
      name: "Nike Air Max 270",
      brand: "Nike",
      price: 129.99,
      category: "Running",
      size: ["7", "8", "9", "10", "11"],
      color: "White/Black",
      image: "nike-air-max.jpg",
      description: "Premium cushioning with revolutionary Air unit.",
      stock: 50
    },
    {
      id: 2,
      name: "Adidas Ultraboost 22",
      brand: "Adidas",
      price: 189.99,
      category: "Running",
      size: ["7", "8", "9", "10"],
      color: "Core Black",
      image: "adidas-ultraboost.jpg",
      description: "Responsive Boost cushioning for ultimate comfort.",
      stock: 30
    },
    {
      id: 3,
      name: "Puma RS-X3",
      brand: "Puma",
      price: 99.99,
      category: "Casual",
      size: ["8", "9", "10", "11", "12"],
      color: "Blue/White",
      image: "puma-rsx3.jpg",
      description: "Bold design with retro-modern fusion.",
      stock: 45
    },
    {
      id: 4,
      name: "New Balance 574",
      brand: "New Balance",
      price: 79.99,
      category: "Casual",
      size: ["7", "8", "9", "10"],
      color: "Grey",
      image: "newbalance-574.jpg",
      description: "Classic lifestyle sneaker with timeless appeal.",
      stock: 60
    },
    {
      id: 5,
      name: "Jordan 1 High",
      brand: "Jordan",
      price: 169.99,
      category: "Basketball",
      size: ["8", "9", "10", "11"],
      color: "Red/Black",
      image: "jordan-1.jpg",
      description: "Iconic basketball shoe with premium leather.",
      stock: 25
    },
    {
      id: 6,
      name: "Vans Old Skool",
      brand: "Vans",
      price: 64.99,
      category: "Skate",
      size: ["7", "8", "9", "10", "11"],
      color: "Black/White",
      image: "vans-oldskool.jpg",
      description: "Classic skate shoe with signature sidestripe.",
      stock: 80
    }
  ]
};

// Routes
app.get('/api/shoes', (req, res) => {
  const { category, search, minPrice, maxPrice } = req.query;
  let filteredShoes = shoesData.shoes;

  if (category) {
    filteredShoes = filteredShoes.filter(shoe => shoe.category === category);
  }
  
  if (search) {
    filteredShoes = filteredShoes.filter(shoe => 
      shoe.name.toLowerCase().includes(search.toLowerCase()) ||
      shoe.brand.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (minPrice || maxPrice) {
    filteredShoes = filteredShoes.filter(shoe => {
      const price = shoe.price;
      return (!minPrice || price >= parseFloat(minPrice)) &&
             (!maxPrice || price <= parseFloat(maxPrice));
    });
  }

  res.json(filteredShoes);
});

app.get('/api/shoes/:id', (req, res) => {
  const shoe = shoesData.shoes.find(s => s.id === parseInt(req.params.id));
  if (shoe) {
    res.json(shoe);
  } else {
    res.status(404).json({ error: 'Shoe not found' });
  }
});

app.post('/api/cart/add', (req, res) => {
  // Simulate cart addition (in real app, this would save to user session/database)
  res.json({ success: true, message: 'Item added to cart' });
});

app.post('/api/orders', (req, res) => {
  // Simulate order creation
  console.log('New order:', req.body);
  res.json({ 
    success: true, 
    orderId: 'ORD-' + Date.now(),
    message: 'Order placed successfully!'
  });
});

app.listen(PORT, () => {
  console.log(`PediPalace server running on http://localhost:${PORT}`);
});