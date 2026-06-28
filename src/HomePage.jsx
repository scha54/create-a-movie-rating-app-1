import React, { useState } from "react";
import MovieItem from "./MovieItem";
import Modal from "./components/ui/Modal";
import MovieForm from "./components/MovieForm";

export function MovieSkeleton() {
  return (
    <div className="movie-item flex flex-col justify-between h-full animate-pulse" data-testid="movie-skeleton">
      <div>
        <div className="movie-item-image-wrapper bg-gray-200"></div>
        <div className="movie-item-content-wrapper flex flex-col gap-3">
          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
          <div className="flex gap-2">
            <div className="h-5 bg-gray-200 rounded-full w-16"></div>
            <div className="h-5 bg-gray-200 rounded-full w-16"></div>
          </div>
          <div className="space-y-2 mt-2">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
          <div className="flex justify-between items-center mt-auto pt-4">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-4 w-4 bg-gray-200 rounded-sm"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="px-5 pb-5 pt-4 flex items-center gap-2 border-t border-gray-100 mt-auto">
        <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        <div className="h-8 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  );
}

export default function HomePage({
  movies,
  loading,
  onRate,
  onRemove,
  onClearRatings,
  onAddMovie,
  onUpdateMovie,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMovie, setActiveMovie] = useState(null);

  const totalMovies = movies.length;
  const ratedMovies = movies.filter((m) => typeof m.rating === "number" && m.rating > 0);
  const averageRating = ratedMovies.length > 0
    ? (ratedMovies.reduce((sum, m) => sum + m.rating, 0) / ratedMovies.length).toFixed(1)
    : "N/A";

  const handleAddClick = () => {
    setActiveMovie(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (movie) => {
    setActiveMovie(movie);
    setIsModalOpen(true);
  };

  const handleSave = (movieData) => {
    if (activeMovie) {
      onUpdateMovie(activeMovie.id, movieData);
    } else {
      onAddMovie(movieData);
    }
    setIsModalOpen(false);
    setActiveMovie(null);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setActiveMovie(null);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 my-4 px-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <h1 className="text-3xl font-extrabold text-gray-900">Movie Rating App</h1>
          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl shadow-xs border border-gray-100 text-sm font-medium text-gray-600">
            <div className="flex items-center gap-1.5">
              <span>Total Movies:</span>
              <span className="text-gray-950 font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md" data-testid="total-movies">{totalMovies}</span>
            </div>
            <div className="w-px h-4 bg-gray-200"></div>
            <div className="flex items-center gap-1.5">
              <span>Average Rating:</span>
              <span className="text-gray-950 font-bold bg-yellow-50 text-yellow-700 px-2.5 py-0.5 rounded-md" data-testid="avg-rating">{averageRating}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onClearRatings}
            className="btn bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 flex items-center gap-2 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Remove Ratings
          </button>
          <button
            onClick={handleAddClick}
            className="btn btn-primary flex items-center gap-2 cursor-pointer"
            aria-hidden={isModalOpen ? "true" : undefined}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Movie
          </button>
        </div>
      </div>

      {loading ? (
        <div className="movie-list">
          {[1, 2, 3, 4].map((i) => (
            <MovieSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="movie-list">
          {movies.map((movie) => (
            <MovieItem
              key={movie.id}
              movie={movie}
              onEdit={handleEditClick}
              onRemove={onRemove}
              onRate={onRate}
            />
          ))}
        </div>
      )}

      {isModalOpen && (
        <Modal onClose={handleCancel}>
          <MovieForm
            key={activeMovie ? activeMovie.id : "new"}
            movie={activeMovie}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </Modal>
      )}
    </div>
  );
}
