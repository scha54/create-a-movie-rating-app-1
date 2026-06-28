import React from "react";
import { useParams, Link } from "react-router";
import { MoviePoster, MovieGenres, MovieRatingStars } from "./MovieItem";

export default function MovieDetailPage({ movies, onRate }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center my-12 flex flex-col items-center gap-4">
        <svg className="w-16 h-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-900">Movie Not Found</h2>
        <p className="text-sm text-gray-500">We couldn't find the movie you were looking for.</p>
        <Link
          to="/"
          className="btn btn-primary mt-2 inline-flex items-center gap-2 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Homepage
        </Link>
      </div>
    );
  }

  const hasRating = typeof movie.rating === "number" && movie.rating > 0;

  return (
    <div className="w-full max-w-4xl px-6 my-4 flex flex-col gap-6">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer group"
        >
          <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to movies
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row min-h-[450px]">
        {/* Left/Top: Poster */}
        <div className="w-full md:w-2/5 movie-detail-poster relative bg-gray-50">
          <MoviePoster
            image={movie.image}
            name={movie.name}
            rating={movie.rating}
            hasRating={hasRating}
            inTheaters={movie.inTheaters}
          />
        </div>

        {/* Right/Bottom: Content */}
        <div className="w-full md:w-3/5 p-6 md:p-10 flex flex-col gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              {movie.name}
            </h1>
          </div>

          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
              Genres
            </span>
            <MovieGenres genres={movie.genres} />
          </div>

          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
              Synopsis
            </span>
            <p className="text-base text-gray-600 leading-relaxed">
              {movie.description}
            </p>
          </div>

          <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Your Rating
              </span>
              <MovieRatingStars
                rating={movie.rating}
                hasRating={hasRating}
                onRate={(rating) => onRate && onRate(movie.id, rating)}
              />
            </div>
            {movie.inTheaters && (
              <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-700 px-4 py-2 rounded-xl text-sm font-semibold">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                </span>
                Now Playing in Theaters
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
