const express = require("express");
const { getBooks, addBook, updateBook, deleteBook } = require("../controllers/bookController");
const { authUser, adminOnly } = require("../middlewares/authUser");

const router = express.Router();

router.get("/", authUser, getBooks);
router.post("/", authUser, adminOnly, addBook);
router.put("/:id", authUser, adminOnly, updateBook);
router.delete("/:id", authUser, adminOnly, deleteBook);

module.exports = { bookRouter: router };