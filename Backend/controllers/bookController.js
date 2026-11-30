const { bookModel } = require("../models/bookModel");

const getBooks = async (req, res) => {
  try {
    const books = await bookModel.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addBook = async (req, res) => {
  try {
    const { title, author, category, pubYear , totalCopies } = req.body;
    const copies = Number(totalCopies) || 1;
    const book = await bookModel.create({
      title,
      author,
      category,
      pubYear,
      totalCopies: copies,
      availableCopies: copies,
    });
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const { title, author, category, pubYear, totalCopies } = req.body;
    const updated = await bookModel.findByIdAndUpdate(
  req.params.id,
  { title, author, category, pubYear, totalCopies: Number(totalCopies) },
  { returnDocument: "after" }
);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    await bookModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
module.exports = { getBooks, addBook, updateBook, deleteBook };