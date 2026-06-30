const path = require('path');
const { readJSON, writeJSON } = require('./helpers');

const CART_PATH = path.join(__dirname, '..', 'data', 'cart.json');
const PRODUCTS_PATH = path.join(__dirname, '..', 'data', 'products.json');

exports.getCart = async (req, res, next) => {
  try {
    const cart = await readJSON(CART_PATH);
    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) return res.status(400).json({ success: false, message: 'productId required' });

    const products = await readJSON(PRODUCTS_PATH);
    const product = products.find(p => String(p.id) === String(productId));
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    const cart = await readJSON(CART_PATH);
    const existing = cart.find(item => String(item.product.id) === String(productId));
    if (existing) {
      existing.quantity = Math.max(1, existing.quantity + Number(quantity));
    } else {
      cart.push({ id: Date.now().toString(), product, quantity: Number(quantity) });
    }
    await writeJSON(CART_PATH, cart);
    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { quantity } = req.body;
    const cart = await readJSON(CART_PATH);
    const item = cart.find(i => String(i.id) === String(id));
    if (!item) return res.status(404).json({ success: false, message: 'Cart item not found' });
    item.quantity = Number(quantity) || item.quantity;
    if (item.quantity <= 0) {
      const filtered = cart.filter(i => String(i.id) !== String(id));
      await writeJSON(CART_PATH, filtered);
      return res.json({ success: true, data: filtered });
    }
    await writeJSON(CART_PATH, cart);
    res.json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
};

exports.removeCartItem = async (req, res, next) => {
  try {
    const id = req.params.id;
    const cart = await readJSON(CART_PATH);
    const filtered = cart.filter(i => String(i.id) !== String(id));
    await writeJSON(CART_PATH, filtered);
    res.json({ success: true, data: filtered });
  } catch (err) {
    next(err);
  }
};
