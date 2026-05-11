import express from "express";
import Book from "../models/Book.js";
import Request from "../models/Request.js";
const router = express.Router();

// 👉 GET all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// 👉 ADD book
router.post("/", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

// 👉 REQUEST book
router.put("/:id/request", async (req, res) => {
  try {

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found ❌" });
    }

    if (book.available <= 0) {
      return res.status(400).json({ message: "No copies available ❌" });
    }

    // ✅ Update book
    book.available -= 1;
    book.requests += 1;

    await book.save();

    // ✅ Save request history
    await Request.create({
      bookTitle: book.title,
      requestedBy: "Sachin" // temporary user
    });

    res.json(book);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Request failed ❌" });
  }
});
router.put("/:id/return", async (req, res) => {
  try {

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found ❌"
      });
    }

    // ✅ Increase availability
    book.available += 1;

    await book.save();

    res.json(book);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Return failed ❌"
    });
  }
});

export default router;