// runs when no route matches
const notFound = (req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
};

// every error from the controllers comes here
// (Express 5 sends errors from async functions here automatically)
const errorHandler = (err, req, res, next) => {
  // wrong id format, like /api/books/123
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid value for ${err.path}: ${err.value}` });
  }

  // schema validation failed
  if (err.name === 'ValidationError') {
    const details = {};
    for (const field in err.errors) {
      details[field] = err.errors[field].message;
    }
    return res.status(400).json({ error: 'Validation failed', details });
  }

  // same ISBN added again
  if (err.code === 11000) {
    return res.status(409).json({ error: 'A book with this ISBN already exists' });
  }

  // body is not proper JSON
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }

  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
};

module.exports = { notFound, errorHandler };
