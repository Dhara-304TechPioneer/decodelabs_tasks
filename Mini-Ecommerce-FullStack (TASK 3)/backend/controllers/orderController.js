const path = require('path');
const { readJSON, writeJSON } = require('./helpers');

const ORDERS_PATH = path.join(__dirname, '..', 'data', 'orders.json');
const CART_PATH = path.join(__dirname, '..', 'data', 'cart.json');

exports.createOrder = async (req, res, next) => {
  try {
    const { name, email, address } = req.body;
    if (!name || !email || !address) return res.status(400).json({ success: false, message: 'Missing fields' });

    const cart = await readJSON(CART_PATH);
    if (!cart || cart.length === 0) return res.status(400).json({ success: false, message: 'Cart is empty' });

    const orders = await readJSON(ORDERS_PATH);
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const order = {
      id: Date.now().toString(),
      name,
      email,
      address,
      items: cart,
      total,
      createdAt: new Date().toISOString()
    };
    orders.push(order);
    await writeJSON(ORDERS_PATH, orders);
    // clear cart
    await writeJSON(CART_PATH, []);
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};
