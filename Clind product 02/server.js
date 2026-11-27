const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const ORDERS_FILE = path.join(__dirname, 'orders.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

if (!fs.existsSync(ORDERS_FILE)) {
  fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2));
}

// Get All Confirmed Orders
app.get('/api/orders', (req, res) => {
  const orders = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8'));
  res.json({ success: true, count: orders.length, orders });
});

// Create New Perfume Order
app.post('/api/orders', (req, res) => {
  const { customerName, phone, location, items, totalAmount } = req.body;

  if (!customerName || !phone || !location || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Name, phone, location, and at least one perfume item are required.'
    });
  }

  const orders = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8'));
  const newOrder = {
    orderId: `SAIEF-${Date.now()}`,
    status: 'ORDER GRANTED',
    customerName,
    phone,
    location,
    items,
    totalAmount,
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));

  res.status(201).json({
    success: true,
    message: 'ORDER GRANTED',
    order: newOrder
  });
});

app.listen(PORT, () => {
  console.log(`SAIEF Parfumerie Server running on http://localhost:${PORT}`);
});