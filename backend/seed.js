import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "./models/Book.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // ❗ पहले पुराने data हटाओ (optional)
    await Book.deleteMany();

    // ✅ Insert new data
    await Book.insertMany([
      { title: "Atomic Habits", author: "James Clear", available: 5, requests: 2 },
      { title: "1984", author: "George Orwell", available: 8, requests: 5},
      { title: "Harry Potter", author: "J.K. Rowling", available: 10, requests: 11 },
      { title: "Dark Story", author: "A.K.Gg", available: 6, requests: 13 }
    ]);

    console.log("Database seeded ✅");
    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seedData();