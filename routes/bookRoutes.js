const express = require("express");
const router = express.Router();
const Book = require("../models/bookModel");


// ADD BOOKS (minimum 7)
router.post("/add", async (req, res) => {
  try {
    const data = req.body;

    if (data.length < 7) {
      return res.send("Minimum 7 books required");
    }

    await Book.insertMany(data);
    res.send("Books added");
  } catch (err) {
    res.send(err.message);
  }
});


// VIEW ALL BOOKS
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.send(books);
});


// FILTER BY CATEGORY
router.get("/category/:cat", async (req, res) => {
  const books = await Book.find({ category: req.params.cat });
  res.send(books);
});


// BOOKS AFTER 2015
router.get("/after/2015", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  res.send(books);
});


// UPDATE COPIES
router.put("/update/:id", async (req, res) => {
  const change = req.body.change;
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.send("Book not found");
  }

  if (book.availableCopies + change < 0) {
    return res.send("Stock cannot be negative");
  }

  book.availableCopies += change;
  await book.save();

  res.send("Copies updated");
});


// CHANGE CATEGORY
router.put("/category-change/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.send("Book not found");
  }

  book.category = req.body.category;
  await book.save();

  res.send("Category updated");
});


// DELETE ONLY IF STOCK = 0
router.delete("/delete/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.send("Book not found");
  }

  if (book.availableCopies === 0) {
    await Book.findByIdAndDelete(req.params.id);
    return res.send("Book deleted");
  }

  res.send("Cannot delete, stock available");
});

module.exports = router;