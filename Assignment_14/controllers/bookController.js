const mongoose = require("mongoose");
const Book = require("../models/bookModel");

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message });

const ok = (res, message, data, status = 200) =>
  res.status(status).json({ success: true, message, data });

const createBook = async (req, res) => {
  const book = await Book.create(req.body || {});
  ok(res, "Book created", book, 201);
};

const getBooks = async (req, res) => {
  const books = await Book.find();
  ok(res, "Books retrieved", books);
};

const searchBooks = async (req, res) => {
  const { title } = req.query;
  if (typeof title !== "string" || !title.trim())
    return fail(res, 400, "title is required");
  const safe = title.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const books = await Book.find({ title: { $regex: safe, $options: "i" } });
  ok(res, "Search results", books);
};

const getAvailableBooks = async (req, res) => {
  const books = await Book.find({ available: true });
  ok(res, "Available books", books);
};


const options = { returnDocument: "after", runValidators: true };

const getBookById = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return fail(res, 400, "Invalid ID");
  const book = await Book.findById(req.params.id);
  if (!book) return fail(res, 404, "Book not found");
  ok(res, "Book retrieved", book);
};

const replaceBook = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return fail(res, 400, "Invalid ID");
  const book = await Book.findOneAndReplace(
    { _id: req.params.id }, req.body || {}, options
  );
  if (!book) return fail(res, 404, "Book not found");
  ok(res, "Book replaced", book);
};

const updateBook = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return fail(res, 400, "Invalid ID");
  if (!req.body || Object.keys(req.body).length === 0)
    return fail(res, 400, "No fields to update");
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, options);
  if (!book) return fail(res, 404, "Book not found");
  ok(res, "Book updated", book);
};

const deleteBook = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return fail(res, 400, "Invalid ID");
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return fail(res, 404, "Book not found");
  ok(res, "Book deleted", book);
};

module.exports = {
  createBook, getBooks, searchBooks, getAvailableBooks,
  getBookById, replaceBook, updateBook, deleteBook
};