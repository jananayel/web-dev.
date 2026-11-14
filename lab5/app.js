import { useState } from "react";
import "./styles.css";

function MovieCard({ movie, onRemove }) {
  return (
    <li className="movie-card">
      <h3 className="movie-title">{movie.title}</h3>
      <div className="stars">{"⭐".repeat(movie.rating)}</div>
      <p className="review">{movie.review}</p>
      <button className="remove-btn" onClick={() => onRemove(movie.id)}>
        Remove
      </button>
    </li>
  );
}

export default function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(1);

  function handleAdd() {
    if (title.trim() === "") return;

    const newMovie = {
      id: Date.now(),
      title: title,
      review: review,
      rating: rating,
    };

    setMovies([...movies, newMovie]);
    setTitle("");
    setReview("");
    setRating(1);
  }

  function handleRemove(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  return (
    <div className="app">
      <h1>🎬 My Watch List</h1>

      <div className="movie-form">
        <input
          placeholder="Movie title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          <option value={1}>1 ⭐</option>
          <option value={2}>2 ⭐</option>
          <option value={3}>3 ⭐</option>
          <option value={4}>4 ⭐</option>
          <option value={5}>5 ⭐</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />

        <button className="add-btn" onClick={handleAdd}>
          Add Movie
        </button>
      </div>

      {movies.length === 0 ? (
        <p>No movies yet.</p>
      ) : (
        <ul className="movie-list">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onRemove={handleRemove} />
          ))}
        </ul>
      )}
    </div>
  );
}