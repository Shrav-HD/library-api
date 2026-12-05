require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/book.routes');
const { notFound, errorHandler } = require('./middleware/error');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    name: 'Library Books API',
    routes: [
      'GET    /api/books',
      'GET    /api/books/:id',
      'POST   /api/books',
      'PUT    /api/books/:id',
      'DELETE /api/books/:id'
    ]
  });
});

app.use('/api/books', bookRoutes);

// these two must be after all routes
app.use(notFound);
app.use(errorHandler);

connectDB().then(() => {
  app.listen(port, () => console.log(`Library API running on port ${port}`));
});
