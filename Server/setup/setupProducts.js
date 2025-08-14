require('dotenv').config();
const mongoose = require('mongoose');
const { Product } = require('../Models/productSchema');

const sampleProducts = [
  {
    title: "4K OLED Smart TV",
    description: "Premium 55-inch 4K OLED display with HDR technology and built-in streaming apps",
    price: 1299.99,
    image: "/images/products/sam.jpg",
    category: "Indoor"
  },
  {
    title: "Outdoor Weatherproof TV",
    description: "65-inch outdoor TV with weatherproof casing, perfect for patios and outdoor entertainment",
    price: 2499.99,
    image: "/images/products/sam.jpg",
    category: "Outdoor"
  },
  {
    title: "Gaming TV Pro",
    description: "43-inch gaming-optimized TV with 120Hz refresh rate and low input lag",
    price: 899.99,
    image: "/images/products/sam.jpg",
    category: "Indoor"
  },
  {
    title: "Commercial Outdoor Display",
    description: "75-inch commercial-grade outdoor display for restaurants and outdoor venues",
    price: 3499.99,
    image: "/images/products/sam.jpg",
    category: "Outdoor"
  },
  {
    title: "8K Ultra HD TV",
    description: "65-inch 8K resolution TV with AI upscaling and premium sound system",
    price: 3999.99,
    image: "/images/products/sam.jpg",
    category: "Indoor"
  },
  {
    title: "Portable Outdoor TV",
    description: "32-inch portable outdoor TV with built-in battery and carrying case",
    price: 599.99,
    image: "/images/products/sam.jpg",
    category: "Outdoor"
  },
  {
    title: "Curved Gaming Monitor",
    description: "34-inch curved ultrawide gaming monitor with 144Hz refresh rate and G-Sync",
    price: 799.99,
    image: "/images/products/sam.jpg",
    category: "Indoor"
  },
  {
    title: "Smart Mirror TV",
    description: "55-inch smart mirror TV that doubles as a bathroom mirror with built-in speakers",
    price: 1899.99,
    image: "/images/products/sam.jpg",
    category: "Indoor"
  },
  {
    title: "Poolside Outdoor TV",
    description: "55-inch outdoor TV with anti-glare screen and waterproof remote, perfect for pool areas",
    price: 2199.99,
    image: "/images/products/sam.jpg",
    category: "Outdoor"
  },
  {
    title: "Mini LED TV",
    description: "75-inch mini LED TV with 1000+ local dimming zones for exceptional contrast",
    price: 2799.99,
    image: "/images/products/asm.jpg",
    category: "Indoor"
  },
  {
    title: "Digital Signage Display",
    description: "86-inch commercial digital signage display with 24/7 operation capability",
    price: 4299.99,
    image: "/images/products/sam.jpg",
    category: "Outdoor"
  },
  {
    title: "Art Frame TV",
    description: "65-inch art frame TV that displays artwork when not in use, perfect for living rooms",
    price: 1699.99,
    image: "/images/products/sam.jpg",
    category: "Indoor"
  }
];

async function setupProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Clear existing products
    await Product.deleteMany({});

    // Add sample products
    await Product.insertMany(sampleProducts);

    console.log('Sample products added successfully!');
    console.log(`Added ${sampleProducts.length} products`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error setting up products:', error);
    process.exit(1);
  }
}

setupProducts(); 