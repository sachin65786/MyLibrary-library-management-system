import "../styles/Home.css";
import { useNavigate } from "react-router-dom";

function HomePage({ books }) {
  const navigate = useNavigate();

  const totalBooks = books.length;

  const totalRequests = books.reduce(
    (sum, b) => sum + b.requests,
    0
  );

  const totalAvailable = books.reduce(
    (sum, b) => sum + b.available,
    0
  );

  const popularBooks = books.filter(b => b.requests > 7).length;

  const topBooks = [...books]
    .sort((a, b) => b.requests - a.requests)
    .slice(0, 3);

  return (
    <div className="home">
      <div className="container">

        <h1 className="welcome-title">
  Welcome to <span>My Library</span> 📚
</h1>

        <p className="subtitle">
          Discover, manage, and organize your books easily.
        </p>

        {/* ACTION CARDS */}
        <div className="features">
          <div className="card" onClick={() => navigate("/books")}>
            📖 View all books
          </div>

          <div className="card" onClick={() => navigate("/add-book")}>
            ➕ Add new books
          </div>

          <div className="card">
            📊 Track popularity
          </div>
        </div>

        {/* STATS */}
        <div className="stats">
          <div className="stat-box">
            <h2>{totalBooks}</h2>
            <p>Books</p>
          </div>

          <div className="stat-box">
            <h2>{totalRequests}</h2>
            <p>Total Requests</p>
          </div>

          <div className="stat-box">
            <h2>{totalAvailable}</h2>
            <p>Available</p>
          </div>

          <div className="stat-box">
            <h2>{popularBooks}</h2>
            <p>Popular Books</p>
          </div>
        </div>

        {/* 🔥 TOP REQUESTED */}
        <div className="popular-section">
          <h3>🔥 Top Requested Books</h3>

          {topBooks.map((b, i) => (
            <div key={i} className="popular-item">
              <span className="book-name">{b.title}</span>
              <span className="request-count">
                {b.requests} requests
              </span>
            </div>
          ))}
        </div>

        {/* ABOUT */}
        <div className="about-box">
          <h3>About This System</h3>
          <p>
            This Library Management System allows users to manage books,
            track their popularity based on requests, and maintain records
            efficiently using modern web technologies.
          </p>
        </div>

      </div>
    </div>
  );
}

export default HomePage;