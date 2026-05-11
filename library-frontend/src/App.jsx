import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import AddBookPage from "./pages/AddBookPage";
import LoginPage from "./pages/LoginPage";
import "./styles/App.css";
import { useState,useEffect } from "react";

function App() {

  // ✅ Use backend as source of truth
  const [books, setBooks] = useState([]);

  // ✅ Check login
  const user = JSON.parse(localStorage.getItem("user"));
  const fetchBooks = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/books");
    const data = await res.json();
    setBooks(data);
  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  fetchBooks();
}, []);

  return (
    <Router>
      <div className="app-container">

        {/* LEFT SIDEBAR */}
        <div className="sidebar">
          <h2 className="logo">📚 My Library</h2>

          <Link to="/">Home</Link>
          <Link to="/books">Books</Link>
          <Link to="/add-book">Add Book</Link>

          {/* 🔐 LOGIN / LOGOUT */}
          {!user ? (
            <Link to="/login">Login</Link>
          ) : (
            <button
              className="logout-btn"
              onClick={() => {
                localStorage.removeItem("user");
                window.location.reload(); // refresh UI
              }}
            >
              Logout
            </button>
          )}
        </div>

        {/* RIGHT CONTENT */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<HomePage books={books} />} />
            <Route path="/books" element={<BooksPage books={books} setBooks={setBooks} />} />
            <Route path="/add-book" element={<AddBookPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;