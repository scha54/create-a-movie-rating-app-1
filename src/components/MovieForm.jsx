import React, { useState, useRef, useEffect } from "react";

const AVAILABLE_GENRES = [
  "Action",
  "Comedy",
  "Drama",
  "Sci-Fi",
  "Thriller",
  "Romance",
  "Horror",
  "Crime"
];

export default function MovieForm({ movie, onSave, onCancel }) {
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  const [name, setName] = useState(movie?.name || "");
  const [description, setDescription] = useState(movie?.description || "");
  const [imageUrl, setImageUrl] = useState(movie?.imageUrl || movie?.image || "");
  const [genres, setGenres] = useState(movie?.genres || []);
  const [inTheaters, setInTheaters] = useState(!!movie?.inTheaters);

  const [errors, setErrors] = useState({
    name: "",
    genres: "",
  });

  const handleNameChange = (e) => {
    setName(e.target.value);
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: "" }));
    }
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleImageUrlChange = (e) => {
    setImageUrl(e.target.value);
  };

  const handleGenreChange = (genre) => {
    setGenres((prev) => {
      const nextGenres = prev.includes(genre)
        ? prev.filter((g) => g !== genre)
        : [...prev, genre];
      if (errors.genres && nextGenres.length > 0) {
        setErrors((prevErrors) => ({ ...prevErrors, genres: "" }));
      }
      return nextGenres;
    });
  };

  const handleInTheatersChange = (e) => {
    setInTheaters(e.target.checked);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let hasErrors = false;
    const newErrors = { name: "", genres: "" };

    if (!name.trim()) {
      newErrors.name = "Movie name is required.";
      hasErrors = true;
    }

    if (genres.length === 0) {
      newErrors.genres = "At least one genre must be selected.";
      hasErrors = true;
    }

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    onSave({
      name: name.trim(),
      description,
      imageUrl,
      genres,
      inTheaters
    });
  };

  const isEditing = !!movie;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          {isEditing ? "Edit Movie" : "Add New Movie"}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {isEditing ? "Modify the movie details below." : "Fill in the details to add a new movie to the rating list."}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {/* Movie Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-semibold text-gray-700">
            Movie Name
          </label>
          <input
            ref={nameInputRef}
            type="text"
            id="name"
            name="name"
            required
            value={name}
            onChange={handleNameChange}
            placeholder="e.g., Inception"
            className={`w-full ${errors.name ? "border-red-500! focus:ring-red-500! focus:border-red-500!" : ""}`}
          />
          {errors.name && (
            <p className="text-xs text-red-600 font-semibold mt-1">
              {errors.name}
            </p>
          )}
        </div>

        {/* Movie Description */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="description" className="text-sm font-semibold text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={3}
            value={description}
            onChange={handleDescriptionChange}
            placeholder="A mind-bending sci-fi heist thriller..."
            className="w-full resize-none"
          />
        </div>

        {/* Image URL */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="imageUrl" className="text-sm font-semibold text-gray-700">
            Image URL
          </label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={imageUrl}
            onChange={handleImageUrlChange}
            placeholder="https://example.com/poster.jpg"
            className="w-full"
          />
        </div>

        {/* Genres Selection */}
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-gray-700">Genres</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {AVAILABLE_GENRES.map((genre) => {
              const isChecked = genres.includes(genre);
              return (
                <label
                  key={genre}
                  className="flex items-center gap-2 p-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm cursor-pointer transition-colors duration-150 select-none"
                >
                  <input
                    type="checkbox"
                    name="genres"
                    value={genre}
                    checked={isChecked}
                    onChange={() => handleGenreChange(genre)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded-md focus:ring-blue-500"
                  />
                  <span className="text-gray-700 font-medium">{genre}</span>
                </label>
              );
            })}
          </div>
          {errors.genres && (
            <p className="text-xs text-red-600 font-semibold mt-1">
              {errors.genres}
            </p>
          )}
        </div>

        {/* In Theaters Checkbox */}
        <div className="flex items-center gap-2.5 p-1">
          <input
            type="checkbox"
            id="inTheaters"
            name="inTheaters"
            checked={inTheaters}
            onChange={handleInTheatersChange}
            className="w-5 h-5 text-blue-600 border-gray-300 rounded-md focus:ring-blue-500"
          />
          <label htmlFor="inTheaters" className="text-sm font-semibold text-gray-700 cursor-pointer select-none">
            Currently playing in theaters
          </label>
        </div>

        {/* Actions Button Group */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary px-5"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary px-5"
          >
            {isEditing ? "Save Changes" : "Add Movie"}
          </button>
        </div>
      </form>
    </div>
  );
}
