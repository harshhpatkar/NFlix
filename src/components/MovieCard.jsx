import React from "react";
import star from "../../public/readme/star.png";
import { useNavigate } from "react-router-dom";
import nopng from "../../public/no-movie.png";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div
      className="movie-card cursor-pointer"
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
    >
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : nopng}
        alt={movie.Title}
      />

      <div className="mt-4">
        <h3>{movie.Title}</h3>
        <h4 className="text-white">{movie.Year}</h4>
      </div>
    </div>
  );
};

export default MovieCard;
