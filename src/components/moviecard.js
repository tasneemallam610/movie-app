import React from "react";
import "./moviecard.css"
import  MovieControls from "./MovieControls"

const MovieCard = ({ movie, type }) => {
  return (
    <div className="movie-card">
      <div className="overlay"></div>

      {movie.poster_path ? (
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
      ) : (<div className="filter-poster"></div>)}
      <MovieControls movie={movie} type={type}/>
    </div>
  );
};

export default MovieCard;