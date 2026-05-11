import { useState, useRef, useEffect } from "react";
import "../styles/Books.css";

function BooksPage({ books, setBooks }) {

  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [sortType, setSortType] = useState("");

  const filterRef = useRef();

  // 📥 FETCH BOOKS FROM BACKEND
  const fetchBooks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/books");
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  // 🧠 LOAD BOOKS + CLOSE FILTER
  useEffect(() => {
    fetchBooks();

    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilter(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 📚 REQUEST BOOK
  const handleRequest = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/books/${id}/request`,
        { method: "PUT" }
      );

      if (!res.ok) {
        alert("Request failed ❌");
        return;
      }

      await res.json();
      fetchBooks(); // refresh list
    } catch (err) {
      console.log(err);
      alert("Error requesting book ❌");
    }
  };

  const handleReturn = async (id) => {
  try {

    const res = await fetch(
      `http://localhost:5000/api/books/${id}/return`,
      {
        method: "PUT"
      }
    );

    if (!res.ok) {
      alert("Return failed ❌");
      return;
    }

    fetchBooks(); // refresh data

  } catch (err) {
    console.log(err);
    alert("Error returning book ❌");
  }
};

  // 🎯 FILTER HANDLER
  const handleFilterSelect = (type, checked) => {
    setSelectedFilters((prev) =>
      checked ? [...prev, type] : prev.filter((f) => f !== type)
    );
  };

  // 🔥 TOP BOOKS
  const topBooks = [...books]
    .sort((a, b) => b.requests - a.requests)
    .slice(0, 3);

  return (
    <div className="books-container">

      {/* HEADER */}
      <div className="books-header">
        <h2>📚 Available Books</h2>

        <div className="top-controls">

          {/* SEARCH */}
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by title or author"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-box"
            />
          </div>

          {/* FILTER */}
          <div className="filter-container" ref={filterRef}>
            <button
              className="filter-btn"
              onClick={() => setShowFilter(!showFilter)}
            >
              Filter ▾
            </button>

            {showFilter && (
              <div className="filter-dropdown">

                <label className="filter-item">
                  <input
                    type="checkbox"
                    checked={selectedFilters.includes("low")}
                    onChange={(e) =>
                      handleFilterSelect("low", e.target.checked)
                    }
                  />
                  <span>Less than 5</span>
                </label>

                <label className="filter-item">
                  <input
                    type="checkbox"
                    checked={selectedFilters.includes("mid")}
                    onChange={(e) =>
                      handleFilterSelect("mid", e.target.checked)
                    }
                  />
                  <span>5 – 10</span>
                </label>

                <label className="filter-item">
                  <input
                    type="checkbox"
                    checked={selectedFilters.includes("high")}
                    onChange={(e) =>
                      handleFilterSelect("high", e.target.checked)
                    }
                  />
                  <span>More than 10</span>
                </label>

              </div>
            )}
          </div>

          {/* SORT */}
          <select
            className="sort-dropdown"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="popular">Most Requested</option>
            <option value="available">Most Available</option>
          </select>

        </div>
      </div>

      {/* 🔥 TOP BOOKS */}
      {topBooks.length > 0 && (
        <div className="top-books-wrapper">
          <div className="top-books">
            <h3>🔥 Top Requested Books</h3>

            <div className="top-cards">
              {topBooks.map((b, i) => (
                <div className="top-card" key={b._id}>
                  <div className="rank">
                    {i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}
                  </div>
                  <h4>{b.title}</h4>
                  <p>{b.requests} Requests</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 📚 BOOK GRID */}
      <div className="book-grid">

        {/* EMPTY STATE */}
        {books.length === 0 && (
          <p style={{ textAlign: "center" }}>
            No books available. Add some 📚
          </p>
        )}

        {[...books]
          .filter((b) => {
            const matchSearch =
              search === "" ||
              b.title.toLowerCase().includes(search.toLowerCase()) ||
              b.author.toLowerCase().includes(search.toLowerCase());

            const matchFilter =
              selectedFilters.length === 0 ||
              selectedFilters.some((f) =>
                f === "low" ? b.requests < 5 :
                f === "mid" ? b.requests >= 5 && b.requests <= 10 :
                f === "high" ? b.requests > 10 :
                false
              );

            return matchSearch && matchFilter;
          })
          .sort((a, b) => {
            if (sortType === "popular") return b.requests - a.requests;
            if (sortType === "available") return b.available - a.available;
            return 0;
          })
          .map((b) => (
            <div className="book-card" key={b._id}>

              <div className="book-cover">📘</div>

              <h3 className="book-title">
                {b.title}
                {b.requests > 7 && (
                  <span className="popular-badge">🔥 Popular</span>
                )}
              </h3>

              <p className="author">{b.author}</p>

              <p className="available">Available: {b.available}</p>
              <p className="requests">Requests: {b.requests}</p>

             <div className="book-actions">

  <button
    onClick={() => handleRequest(b._id)}
    className="request-btn"
    disabled={b.available === 0}
  >
    {b.available === 0
      ? "Not Available"
      : "Request Book"}
  </button>

  <button
    onClick={() => handleReturn(b._id)}
    className="return-btn"
  >
    Return Book
  </button>

</div>

            </div>
          ))}

      </div>

    </div>
  );
}

export default BooksPage;