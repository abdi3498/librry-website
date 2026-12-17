import React, { useState } from "react";
import "./App.css";
import { Analytics } from "@vercel/analytics/react";


const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
    color: "book-orange",
  },
  {
    id: 2,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
    color: "book-green",
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500",
    color: "book-blue",
  },
  {
    id: 4,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Business",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500",
    color: "book-purple",
  },
  {
    id: 5,
    title: "Think Again",
    author: "Adam Grant",
    category: "Self Development",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500",
    color: "book-yellow",
  },
  {
    id: 6,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?w=500",
    color: "book-pink",
  },
];

const categories = [
  "All Books",
  "Fiction",
  "Self Development",
  "Productivity",
  "Business",
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Books");
  const [savedBooks, setSavedBooks] = useState([]);

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Books" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  const toggleSaved = (id) => {
    setSavedBooks((previous) =>
      previous.includes(id)
        ? previous.filter((bookId) => bookId !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">✦</span>
          Book<span>Havens.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#collection">Explore Books</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <a href="#collection" className="saved-count">
            ♡ Saved ({savedBooks.length})
          </a>
          <a href="#collection" className="nav-button">
            Discover Books ↗
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            YOUR NEXT CHAPTER STARTS HERE
          </div>

          <h1>
            Escape into
            <br />
            a world of <span>stories.</span>
          </h1>

          <p>
            Discover thousands of books, explore new ideas,
            and find your next favorite story. Your personal
            reading journey begins here.
          </p>

          <div className="hero-buttons">
            <a href="#collection" className="primary-button">
              Explore Collection <span>↗</span>
            </a>
            <a href="#about" className="secondary-button">
              Learn More
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>12k+</h3>
              <span>Books available</span>
            </div>
            <div>
              <h3>8k+</h3>
              <span>Happy readers</span>
            </div>
            <div>
              <h3>50+</h3>
              <span>Categories</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle"></div>

          <div className="floating-tag tag-top">
            ✨ Discover something new
          </div>

          <div className="hero-book">
            <img
              src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800"
              alt="Featured book"
            />
          </div>

          <div className="floating-card">
            <div className="floating-icon">📖</div>
            <div>
              <strong>Today's Pick</strong>
              <p>Find your inspiration</p>
            </div>
          </div>

          <div className="floating-tag tag-bottom">
            A little reading goes a long way.
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="collection section" id="collection">
        <div className="section-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h2>Find your next <span>favorite.</span></h2>
            <p>Carefully selected stories and ideas worth exploring.</p>
          </div>

          <div className="book-count">
            <strong>{filteredBooks.length}</strong> Books found
          </div>
        </div>

        {/* SEARCH */}
        <div className="collection-controls">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search books or authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "category active" : "category"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* BOOK GRID */}
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <article className="book-card" key={book.id}>
              <div className={`book-image ${book.color}`}>
                <img src={book.image} alt={book.title} />

                <button
                  className={`save-button ${
                    savedBooks.includes(book.id) ? "is-saved" : ""
                  }`}
                  onClick={() => toggleSaved(book.id)}
                  aria-label="Save book"
                >
                  {savedBooks.includes(book.id) ? "♥" : "♡"}
                </button>

                <span className="book-category">
                  {book.category}
                </span>
              </div>

              <div className="book-info">
                <div className="book-rating">
                  <span>★</span> {book.rating}
                </div>

                <h3>{book.title}</h3>
                <p>by {book.author}</p>

                <button
                  className="book-link"
                  onClick={() => toggleSaved(book.id)}
                >
                  {savedBooks.includes(book.id)
                    ? "Remove from list"
                    : "Add to reading list"} ↗
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="empty-state">
            <span>📚</span>
            <h3>No books found</h3>
            <p>Try another title, author, or category.</p>
            <button onClick={() => {
              setSearch("");
              setCategory("All Books");
            }}>
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* ABOUT / CTA */}
      <section className="about-section" id="about">
        <div className="about-content">
          <span className="section-label">MORE THAN JUST BOOKS</span>
          <h2>
            Every book opens
            <br />
            <span>a new door.</span>
          </h2>
          <p>
            Great books do more than tell stories.
            They challenge your thinking, inspire creativity,
            and help you see the world differently.
          </p>
          <a href="#collection" className="primary-button">
            Start Exploring ↗
          </a>
        </div>

        <div className="about-decoration">
          <span>“</span>
          <p>
            A reader lives a thousand lives before
            he dies. The man who never reads lives only one.
          </p>
          <small>— George R. R. Martin</small>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <span className="section-label">THE READING CLUB</span>
        <h2>Good books. Better ideas.</h2>
        <p>Make room for something wonderful in your inbox.</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you for joining BookHaven and congrats!");
          e.target.reset();
        }}>
          <input type="email" placeholder="Enter your email address" required />
          <button type="submit">Join the club ↗</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#" className="logo">
          <span className="logo-icon">✦</span>
          Book<span>Haven.</span>
        </a>

        <p>© 2026 BookHaven. Made for the love of reading.</p>

        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  );
}

export default App;
