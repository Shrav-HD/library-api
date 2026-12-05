const Book = require('../models/book.model');

// GET /api/books  (filters: ?category=Science&available=true)
const getBooks = async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.available) filter.available = req.query.available === 'true';

  const books = await Book.find(filter).sort({ title: 1 });
  res.status(200).json({ total: books.length, books });
};

// GET /api/books/:id
const getBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.status(200).json(book);
};

// POST /api/books
const addBook = async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json({ message: 'Book added successfully', book });
};

// PUT /api/books/:id
const updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.status(200).json({ message: 'Book updated successfully', book });
};

// DELETE /api/books/:id
const deleteBook = async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.status(200).json({ message: `"${book.title}" deleted successfully` });
};

module.exports = { getBooks, getBook, addBook, updateBook, deleteBook };
