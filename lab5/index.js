import { useState } from "react";

function MovieCard({ movie, deleteMovie }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-xl font-bold text-gray-800">{movie.title}</h2>
        <p className="text-gray-600 mt-1">{movie.description}</p>
        <div className="mt-2 text-yellow-400 text-lg">
          {"★".repeat(movie.rating) + "☆".repeat(5 - movie.rating)}
        </div>
      </div>

      <button
        onClick={() => deleteMovie(movie.id)}
        className="mt-3 sm:mt-0 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
      >
        Delete
      </button>
    </div>
  );
}

function MovieList({ movies, deleteMovie }) {
  return (
    <div className="mt-8 w-full max-w-2xl space-y-4">
      {movies.length === 0 ? (
        <p className="text-gray-500 text-center">No movies added yet.</p>
      ) : (
        movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} deleteMovie={deleteMovie} />
        ))
      )}
    </div>
  );
}

function StarRating({ rating, setRating }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex space-x-1">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => setRating(star)}
          className="text-2xl focus:outline-none"
        >
          <span
            className={`${
              star <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            ★
          </span>
        </button>
      ))}
    </div>
  );
}

function MovieForm({ addMovie }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || rating === 0) return;

    const newMovie = {
      id: Date.now(),
      title,
      description,
      rating,
    };

    addMovie(newMovie);
    setTitle("");
    setDescription("");
    setRating(0);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md space-y-4"
    >
      <div>
        <label className="block text-sm text-black font-semibold mb-1">
          Title
        </label>
        <input
          type="text"
          className="w-full border text-black rounded-lg p-2 focus:ring focus:ring-blue-300 outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter movie title"
        />
      </div>

      <div>
        <label className="block text-sm text-black font-semibold mb-1">
          Description
        </label>
        <textarea
          className="w-full border text-black rounded-lg p-2 focus:ring focus:ring-blue-300 outline-none"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter movie description"
          rows={3}
        ></textarea>
      </div>

      <div>
        <label className="block text-sm text-black font-semibold mb-1">
          Rating (click stars)
        </label>
        <StarRating rating={rating} setRating={setRating} />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add Movie
      </button>
    </form>
  );
}

export default function MoviePage() {
  const [movies, setMovies] = useState([]);

  const addMovie = (movie) => {
    setMovies([movie, ...movies]);
  };
  const deleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-black">🎬 Movie List</h1>

      <MovieForm addMovie={addMovie} />

      <MovieList movies={movies} deleteMovie={deleteMovie} />
    </div>
  );
}
