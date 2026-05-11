import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AddBook.css";

function AddBookPage() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    available: ""
  });

  // 🔐 Login protection
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first ❌");
      navigate("/login");
    }
  }, [navigate]);

  // ✏️ Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🚀 Submit to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.author || Number(form.available) <= 0) {
      alert("Fill all fields correctly ❌");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: form.title,
          author: form.author,
          available: Number(form.available)
        })
      });

      if (!res.ok) {
        throw new Error("Failed to add book");
      }

      await res.json();

      alert("Book Added Successfully ✅");

      // Reset form
      setForm({
        title: "",
        author: "",
        available: ""
      });

      // 🔥 Redirect to Books page (better UX)
      navigate("/books");

    } catch (err) {
      console.log(err);
      alert("Error adding book ❌");
    }
  };

  return (
    <div className="add-dark-page">

      <div className="add-dark-card">

        <h2>Add New Book</h2>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Book Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter book title"
            />
          </div>

          <div className="input-group">
            <label>Author</label>
            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Enter author name"
            />
          </div>

          <div className="input-group">
            <label>Available Copies</label>
            <input
              type="number"
              name="available"
              value={form.available}
              onChange={handleChange}
              placeholder="Enter number"
            />
          </div>

          <button className="add-dark-btn">
            Add Book to Library
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddBookPage;