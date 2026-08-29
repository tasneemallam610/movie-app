import React from "react";
import { useMovieContext } from "./context/globalcontext";
import MovieCard from "./moviecard";
import "./watched.css";

const Watched =()=>{
    const MovieContext = useMovieContext()
    return <div className="watched">
        <div className="container">
            <div className="main-heading">
<h1>My watched</h1>
<span className="movies-count"> {MovieContext.watched.length}
     {MovieContext.watched.length ===1 ? " Movie ": "Movies"}</span>
</div>
{MovieContext.watched.length > 0 ? (
    <div className="movie-grid">
{MovieContext.watched.map((movie)=> {
    return <MovieCard key={movie.id} movie={movie} type="watched"/>
})}
</div>
): <h2 className="no-movies">no movies in your list</h2>}

        </div>

    </div>

}
export default Watched;