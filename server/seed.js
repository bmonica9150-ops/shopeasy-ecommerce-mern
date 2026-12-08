// Run with: npm run seed
// Wipes users/products/orders and inserts demo data + one admin and one normal user.
require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8']);
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const img = (seed) => `https://picsum.photos/seed/${seed}/600/450`;

const products = [
  { name: 'Wireless Headphones', description: 'Over-ear Bluetooth headphones with 30-hour battery life and deep bass.', price: 2499, category: 'Electronics', image: img('headphones'), stock: 25 },
  { name: 'Smart Watch', description: 'Fitness tracking, heart-rate monitor and notifications on your wrist.', price: 3999, category: 'Electronics', image: img('smartwatch'), stock: 18 },
  { name: 'Mechanical Keyboard', description: 'Compact RGB mechanical keyboard with tactile blue switches.', price: 2999, category: 'Electronics', image: img('keyboard'), stock: 30 },
  { name: 'Laptop Backpack', description: 'Water-resistant backpack with a padded 15.6" laptop compartment.', price: 1299, category: 'Fashion', image: img('backpack'), stock: 40 },
  { name: 'Running Shoes', description: 'Lightweight breathable running shoes with cushioned soles.', price: 2199, category: 'Fashion', image: img('shoes'), stock: 22 },
  { name: 'Cotton T-Shirt', description: 'Soft 100% cotton round-neck t-shirt, regular fit.', price: 499, category: 'Fashion', image: img('tshirt'), stock: 100 },
  { name: 'Stainless Steel Bottle', description: 'Insulated 750 ml bottle keeps drinks cold for 24 hours.', price: 699, category: 'Home', image: img('bottle'), stock: 60 },
  { name: 'Desk Lamp', description: 'LED desk lamp with 3 brightness levels and USB charging port.', price: 899, category: 'Home', image: img('lamp'), stock: 35 },
  { name: 'Yoga Mat', description: 'Anti-slip 6 mm yoga mat with carrying strap.', price: 799, category: 'Sports', image: img('yogamat'), stock: 45 },
  { name: 'Data Structures Book', description: 'Beginner-friendly guide to data structures and algorithms.', price: 599, category: 'Books', image: img('book'), stock: 50 },
  { name: 'Bluetooth Speaker', description: 'Portable waterproof speaker with 12 hours of playtime.', price: 1799, category: 'Electronics', image: img('speaker'), stock: 28 },
  { name: 'Sunglasses', description: 'UV400 polarized sunglasses with a lightweight frame.', price: 999, category: 'Fashion', image: img('sunglasses'), stock: 0 },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Promise.all([User.deleteMany(), Product.deleteMany(), Order.deleteMany()]);

    await User.create([
      { name: 'Admin', email: 'admin@shop.com', password: 'admin123', role: 'admin' },
      { name: 'Demo User', email: 'user@shop.com', password: 'user123', role: 'user' },
    ]);
    await Product.insertMany(products);

    console.log('Seeded: 2 users, %d products', products.length);
    console.log('Admin  -> admin@shop.com / admin123');
    console.log('User   -> user@shop.com  / user123');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
