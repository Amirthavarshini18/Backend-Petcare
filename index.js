const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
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
app.use(cookieParser());

// Test route
app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Use actual routes
app.use("/api/v1/pets", petRouter);
app.use("/api/v1/users", authRoute);
app.use("/api/v1/products", productRoute);

// Server startup is handled by server.js

module.exports = app;