import { ALL_MOVIES } from "../data/movies";

/**
 * Simulates fetching movies from a database or remote server.
 * @returns {Promise<Array>} A promise that resolves to an array of movies.
 */
export function fetchMovies() {
  return new Promise((resolve) => {
    // Simulate 500ms network delay
    setTimeout(() => {
      resolve([...ALL_MOVIES.items]);
    }, 500);
  });
}
