const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const postRouter = require("./routes/postRouter");

const app = express();

// Built-in & third-party middleware
app.use(cors());
app.use(express.json());

// Application-level logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Mount posts router
app.use("/posts", postRouter);

// 404 fallback middleware
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mini-twitter";

const databaseConnect = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Successful Connection to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log("Press Ctrl+C to stop the server");
    });
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

databaseConnect();
