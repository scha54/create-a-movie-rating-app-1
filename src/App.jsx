import React from "react";
import { Routes, Route } from "react-router";
import { fetchMovies } from "./services/movies-service";
import { useFetch } from "./hooks/useFetch";
import HomePage from "./HomePage";
import MovieDetailPage from "./MovieDetailPage";

export default function App() {
  const { data: movies, loading, setData: setMovies } = useFetch(fetchMovies);

  const handleAddMovie = (movieData) => {
    const newId = movies.length > 0 ? Math.max(...movies.map((m) => m.id)) + 1 : 1;
    const newMovie = {
      id: newId,
      ...movieData,
      image: movieData.imageUrl,
      rating: null,
    };
    setMovies((prevMovies) => [...prevMovies, newMovie]);
  };

  const handleUpdateMovie = (movieId, movieData) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === movieId
          ? { ...movie, ...movieData, image: movieData.imageUrl || movie.image }
          : movie
      )
    );
  };

  const handleRemoveMovie = (movieId) => {
    setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== movieId));
  };

  const handleRateMovie = (movieId, rating) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === movieId ? { ...movie, rating } : movie
      )
    );
  };

  const handleClearRatings = () => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) => ({ ...movie, rating: null }))
    );
  };

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              movies={movies}
              loading={loading}
              onRate={handleRateMovie}
              onRemove={handleRemoveMovie}
              onClearRatings={handleClearRatings}
              onAddMovie={handleAddMovie}
              onUpdateMovie={handleUpdateMovie}
            />
          }
        />
        <Route
          path="/movie/:id"
          element={
            <MovieDetailPage
              movies={movies}
              onRate={handleRateMovie}
            />
          }
        />
      </Routes>
    </div>
  );
}


