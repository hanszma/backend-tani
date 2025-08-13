const { db } = require('../config/firebase');

// Ambil semua data blog dari Firestore
const getAllBlogs = async (req, res) => {
  try {
    const blogsRef = db.collection('blogs');
    const snapshot = await blogsRef.get();
    const blogs = [];
    snapshot.forEach(doc => {
      blogs.push({ id: doc.id, ...doc.data() });
    });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Fungsi utilitas untuk ambil data blog (array saja, bukan response Express)
const getAllBlogsRaw = async () => {
  const blogsRef = db.collection('blogs');
  const snapshot = await blogsRef.get();
  const blogs = [];
  snapshot.forEach(doc => {
    const data = doc.data();
    blogs.push({
      title: data.title,
      category: data.category,
      description: data.description
    });
  });
  return blogs;
};

module.exports = { getAllBlogs, getAllBlogsRaw }; 