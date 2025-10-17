const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/Bookcontroller');
const Authuser = require('../middleware/auth');

// Public routes
router.get('/', getAllBooks);
router.get('/:id', getBookById);

//require authentication
router.post('/', Authuser, createBook);
router.put('/:id', Authuser, updateBook);
router.delete('/:id', Authuser, deleteBook);

module.exports = router;