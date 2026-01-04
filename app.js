const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// DB connection
mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(() => {
    console.log("Database connected");
  })
  .catch((err) => {
    console.log("DB error", err);
  });

// routes
const bookRoutes = require("./routes/bookRoutes");
app.use("/books", bookRoutes);

// server start
app.listen(3000, () => {
  console.log("Server started on port 3000");
});