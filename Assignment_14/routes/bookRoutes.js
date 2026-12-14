const express = require("express");
const c = require("../controllers/bookController");
const router = express.Router();

router.post("/", c.createBook);
router.get("/", c.getBooks);
router.get("/search", c.searchBooks);
router.get("/available", c.getAvailableBooks);
router.get("/:id", c.getBookById);
router.put("/:id", c.replaceBook);
router.patch("/:id", c.updateBook);
router.delete("/:id", c.deleteBook);

module.exports = router;