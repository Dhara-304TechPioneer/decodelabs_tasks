const path = require('path');
const { readJSON } = require('./helpers');

const DATA_PATH = path.join(__dirname, '..', 'data', 'products.json');

exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await readJSON(DATA_PATH);
    res.json({ success: true, data: products });
  } catch (err) {
    next(err);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const products = await readJSON(DATA_PATH);
    const product = products.find(p => String(p.id) === String(id));
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};
