import { StarIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router";

export function MovieRatingBadge({ rating, hasRating }) {
  return (
    <div className="absolute top-3 right-3 flex items-center justify-center w-12 h-12 drop-shadow-md">
      <StarIcon
        className={`w-12 h-12 ${
          hasRating ? "text-yellow-400" : "text-gray-400"
        }`}
      />
      <span className={`absolute text-sm font-bold ${hasRating ? "text-gray-900" : "text-white"}`}>
        {hasRating ? rating : "-"}
      </span>
    </div>
  );
}

export function MovieTheatersBadge() {
  return (
    <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded shadow-md uppercase tracking-wider">
      Now Playing
    </div>
  );
}

export function MoviePoster({ image, name, rating, hasRating, inTheaters }) {
  return (
    <div className="movie-item-image-wrapper">
      {image ? (
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center text-gray-400 gap-2 border-b border-gray-100">
          <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-sm font-semibold">No image</span>
        </div>
      )}

      <MovieRatingBadge rating={rating} hasRating={hasRating} />

      {inTheaters && <MovieTheatersBadge />}
    </div>
  );
}

export function MovieGenres({ genres }) {
  return (
    <div className="movie-item-genres-wrapper">
      {genres.map((genre) => (
        <span key={genre} className="movie-item-genre-tag">
          {genre}
        </span>
      ))}
    </div>
  );
}

export function MovieRatingStars({ rating, hasRating, onRate }) {
  return (
    <div className="movie-item-rating-wrapper">
      <span className="movie-item-rating-text">
        Rating: {hasRating ? `${rating}/5` : "-/5"}
      </span>
      <div className="movie-item-star-icon-wrapper">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRate && onRate(star)}
            className="movie-item-star-icon-button cursor-pointer"
            aria-label={`Rate ${star} stars`}
          >
            <StarIcon
              className={`movie-item-star-icon ${
                hasRating && star <= rating ? "text-yellow-400" : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function MovieDetails({ id, name, genres, description, rating, hasRating, onRate }) {
  return (
    <div className="movie-item-content-wrapper">
      <div className="movie-item-title-wrapper">
        <h2 className="movie-item-title">
          <Link to={`/movie/${id}`} className="text-gray-900 hover:text-blue-600 transition-colors no-underline">
            {name}
          </Link>
        </h2>
      </div>
      <MovieGenres genres={genres} />
      <div className="movie-item-description-wrapper">
        <p className="movie-item-description">{description}</p>
      </div>
      <MovieRatingStars rating={rating} hasRating={hasRating} onRate={onRate} />
    </div>
  );
}

export default function MovieItem({ movie, onEdit, onRemove, onRate }) {
  const hasRating = typeof movie.rating === 'number' && movie.rating > 0;
  return (
    <div className="movie-item flex flex-col justify-between h-full">
      <div>
        <Link to={`/movie/${movie.id}`} className="block">
          <MoviePoster
            image={movie.image}
            name={movie.name}
            rating={movie.rating}
            hasRating={hasRating}
            inTheaters={movie.inTheaters}
          />
        </Link>
        <MovieDetails
          id={movie.id}
          name={movie.name}
          genres={movie.genres}
          description={movie.description}
          rating={movie.rating}
          hasRating={hasRating}
          onRate={(rating) => onRate && onRate(movie.id, rating)}
        />
      </div>
      <div className="px-5 pb-5 pt-4 flex items-center gap-2 border-t border-gray-100 mt-auto">
        <button
          onClick={() => onEdit && onEdit(movie)}
          className="btn btn-secondary py-1.5 px-3 text-xs w-1/2 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </button>
        <button
          onClick={() => onRemove && onRemove(movie.id)}
          className="btn bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 py-1.5 px-3 text-xs w-1/2 flex items-center justify-center gap-1.5 border border-red-100 cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Remove
        </button>
      </div>
    </div>
  );
}
