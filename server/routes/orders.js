const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect, restrict } = require('../middleware/auth');

const router = express.Router();

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

// POST /api/orders  (logged-in user)
// Prices and names are re-read from the DB so the client cannot tamper with them.
router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const orderItems = [];
    let totalPrice = 0;

    for (const item of items) {
      const qty = parseInt(item.quantity);
      if (!qty || qty < 1) return res.status(400).json({ message: 'Invalid quantity' });

      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: 'A product in your cart no longer exists' });
      if (product.stock < qty) {
        return res.status(400).json({ message: `Only ${product.stock} left of "${product.name}"` });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: qty,
      });
      totalPrice += product.price * qty;
    }

    // Reduce stock only after every item has been validated
    for (const oi of orderItems) {
      await Product.updateOne({ _id: oi.product }, { $inc: { stock: -oi.quantity } });
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'COD',
      totalPrice,
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/orders/mine  (order tracking for the logged-in user)
router.get('/mine', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders  (admin: all orders)
router.get('/', protect, restrict('admin'), async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/orders/:id/status  (admin)
router.put('/:id/status', protect, restrict('admin'), async (req, res) => {
  try {
    const { status } = req.body;
    if (!STATUSES.includes(status)) return res.status(400).json({ message: 'Invalid status' });
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
