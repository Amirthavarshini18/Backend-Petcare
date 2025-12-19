const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config({ path: "./config.env" });

const app = express();

// Import routes
const petRouter = require("./Routes/petRoute");
const authRoute = require("./Routes/authRoute");
const productRoute = require("./Routes/productRoute");

// Configure CORS
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));             
app.use(express.json());

// Test route
app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Use actual routes
app.use("/api/v1/pets", petRouter);
app.use("/api/v1/users", authRoute);
app.use("/api/v1/products", productRoute);

const PORT = process.env.PORT_NO || 5000;

// Connect to MongoDB and start server
mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log("✅ MongoDB connected (Local)");
    console.log("Database URL:", process.env.DB_URL);
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`🔗 Test URL: http://localhost:${PORT}/test`);
      console.log(`🔗 Pet API: http://localhost:${PORT}/api/v1/pets/add`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed", err.message);
    console.log("⚠️ Starting server without MongoDB...");
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT} (No Database)`);
    });
  });

module.exports = app;