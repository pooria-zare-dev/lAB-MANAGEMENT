// src/app.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // بهتر است از پکیج cors استفاده کنید
const mainRouter = require("./routes/index");

const app = express();

// Middlewares
app.use(express.json());
app.use(cors()); // جایگزین بهتر برای CORS دستی

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/Lab")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api", mainRouter); // همه روت‌ها با پیشوند /api اجرا می‌شوند
// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
