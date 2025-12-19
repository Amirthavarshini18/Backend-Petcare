const app = require("./index");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config({ path: "./config.env" });

const PORT = process.env.PORT_NO || 5000;

// Start server with or without MongoDB
mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log("✅ MongoDB connected (Local)");
    console.log("Database URL:", process.env.DB_URL);
    startServer();
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed", err.message);
    console.log("⚠️ Starting server without MongoDB...");
    startServer();
  });

function startServer() {
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`🔗 Test URL: http://localhost:${PORT}/test`);
    console.log(`🔗 Pet API: http://localhost:${PORT}/api/v1/pets/add`);
  });
}