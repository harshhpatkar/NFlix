import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Spinner from "../components/Spinner.jsx";
import nopng from "../../public/no-movie.png";

const MovieDetails = () => {
  const { id } = useParams(); // imdbID from URL
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Add loading state
  const [error, setError] = useState(null); // Add error state

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  useEffect(() => {
    const fetchMovie = async () => {
      setIsLoading(true); // Set loading to true when fetching starts
      setError(null); // Clear previous errors
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.Response === "False") {
          throw new Error(data.Error || "Movie not found.");
        }

        setMovie(data);
      } catch (err) {
        console.error("Failed to fetch movie details:", err);
        setError("Failed to load movie details. Please try again later."); // Set user-friendly error message
      } finally {
        setIsLoading(false); // Set loading to false when fetching is complete (success or failure)
      }
    };

    if (id) {
      // Ensure id exists before fetching
      fetchMovie();
    }
  }, [id, API_KEY]); // Added API_KEY to dependency array for completeness

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0d2b] flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0d0d2b] text-white flex items-center justify-center p-8">
        <p className="text-xl text-red-500">{error}</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#0d0d2b] text-white flex items-center justify-center p-8">
        <p className="text-xl">No movie data available.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pattern text-white p-8">
      <div className="max-w-6xl mx-auto  rounded-xl shadow-2xl overflow-hidden p-6 md:p-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start">
          {/* Movie Poster */}
          <div className="flex-shrink-0">
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : nopng}
              alt={movie.Title}
              className="w-full max-w-xs md:max-w-md h-auto rounded-lg shadow-xl border-2 border-gray-700 object-cover"
            />
          </div>

          {/* Movie Details */}
          <div className="flex-grow text-center md:text-left">
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 leading-tight">
              {movie.Title}
            </h1>
            <p className="text-lg text-gray-300 mb-6">{movie.Plot}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-lg">
              <p>
                <strong className="text-blue-300">Year:</strong> {movie.Year}
              </p>
              <p>
                <strong className="text-blue-300">Rated:</strong> {movie.Rated}
              </p>
              <p>
                <strong className="text-blue-300">Released:</strong>{" "}
                {movie.Released}
              </p>
              <p>
                <strong className="text-blue-300">Runtime:</strong>{" "}
                {movie.Runtime}
              </p>
              <p>
                <strong className="text-blue-300">Genre:</strong> {movie.Genre}
              </p>
              <p>
                <strong className="text-blue-300">Director:</strong>{" "}
                {movie.Director}
              </p>
              <p className="md:col-span-2">
                <strong className="text-blue-300">Writer:</strong>{" "}
                {movie.Writer}
              </p>
              <p className="md:col-span-2">
                <strong className="text-blue-300">Actors:</strong>{" "}
                {movie.Actors}
              </p>
              <p>
                <strong className="text-blue-300">Language:</strong>{" "}
                {movie.Language}
              </p>
              <p>
                <strong className="text-blue-300">Country:</strong>{" "}
                {movie.Country}
              </p>
            </div>

            {/* Ratings */}
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-3 text-blue-400">
                  Ratings:
                </h3>
                <div className="flex flex-wrap gap-4">
                  {movie.Ratings.map((rating, index) => (
                    <div
                      key={index}
                      className="bg-[#2a2a6b] p-3 rounded-lg shadow-md flex items-center justify-center text-center flex-col min-w-[120px]"
                    >
                      <p className="text-xl font-bold text-green-400">
                        {rating.Value}
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        {rating.Source}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Box Office and Awards (if available) */}
            {(movie.BoxOffice !== "N/A" || movie.Awards !== "N/A") && (
              <div className="mt-8 pt-6 border-t border-gray-700">
                {movie.BoxOffice !== "N/A" && (
                  <p className="mb-2">
                    <strong className="text-blue-300">Box Office:</strong>{" "}
                    {movie.BoxOffice}
                  </p>
                )}
                {movie.Awards !== "N/A" && (
                  <p>
                    <strong className="text-blue-300">Awards:</strong>{" "}
                    {movie.Awards}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
