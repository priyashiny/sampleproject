const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(() => console.log("Database connected"))
  .catch(err => console.log(err));

// Routes
const bookRoutes = require("./routes/bookRoutes");
app.use("/books", bookRoutes);

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
