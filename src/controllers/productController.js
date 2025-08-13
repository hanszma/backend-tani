const { db } = require('../config/firebase');

// Ambil semua data produk dari Firestore
const getAllProducts = async (req, res) => {
  try {
    const productsRef = db.collection('products');
    const snapshot = await productsRef.get();
    const products = [];
    snapshot.forEach(doc => {
      products.push({ id: doc.id, ...doc.data() });
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Fungsi utilitas untuk ambil data produk (array saja, bukan response Express)
const getAllProductsRaw = async () => {
  const productsRef = db.collection('products');
  const snapshot = await productsRef.get();
  const products = [];
  snapshot.forEach(doc => {
    const data = doc.data();
    products.push({
      id: doc.id,
      name: data.name,
      price: data.price,
      category: data.category,
      stock: data.stock,
      description: data.description
    });
  });
  return products;
};

module.exports = { getAllProducts, getAllProductsRaw }; 