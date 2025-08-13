const express = require("express");
const cors = require("cors");
require("dotenv").config();

const midtransRoutes = require("./routes/midtransRoutes");
const chatRoutes = require("./routes/chatRuotes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Cek server
app.get("/", (req, res) => {
  res.send("Backend API is running");
});

// Rute Midtrans
app.use("/api", midtransRoutes);
app.use("/api", chatRoutes);
app.use("/api", userRoutes);
app.use("/api", productRoutes);
app.use("/api", blogRoutes);
// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});
// Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
