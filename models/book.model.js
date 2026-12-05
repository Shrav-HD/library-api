const mongoose = require('mongoose');

const categories = ['Fiction', 'Science', 'Technology', 'History', 'Biography', 'Other'];

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title can have at most 100 characters']
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true
    },
    isbn: {
      type: String,
      required: [true, 'ISBN is required'],
      unique: true,
      match: [/^(\d{10}|\d{13})$/, 'ISBN must have 10 or 13 digits']
    },
    category: {
      type: String,
      enum: { values: categories, message: 'Category must be one of: ' + categories.join(', ') },
      default: 'Other'
    },
    copies: {
      type: Number,
      required: [true, 'Number of copies is required'],
      min: [1, 'There must be at least 1 copy']
    },
    publishedYear: {
      type: Number,
      min: [1500, 'Published year is too old'],
      max: [new Date().getFullYear(), 'Published year cannot be in the future']
    },
    available: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
