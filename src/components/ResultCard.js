
import "./ResultCard.css";
import { useMovieContext } from "./context/globalcontext";
import * as actions from "./context/actiontypes"
const ResultCard = ({ movie }) => {
  const MovieContext = useMovieContext();
  const storedMovie = MovieContext.watchlist.find ((o)=>o.id===movie.id

);
const storedMovieWatched = MovieContext.watched.find ((o)=>o.id===movie.id

);
const watchlistDisable=storedMovie ? true : storedMovieWatched ? true : false;
const watchedDisable= storedMovieWatched ? true : false;





  return (
    <div className="result-card">
      <div className="poster-wrapper">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="filter-poster">

        </div>

      </div>

      <div className="info">
         <div className="heading">
            <h3 className="title">
{movie.title}

            </h3>
            <p className="release_date">{movie.release_date.slice(0, 4)}</p>
         </div>
         <div className="controls">
    <button  onClick={()=>MovieContext.MoviesDispatch(
      {type :actions.ADD_MOVIE_TO_WATCHLIST ,payload:movie}
    )} className="btn"

    disabled={watchlistDisable}
    >Add to WatchList</button>
    <button    onClick={()=> MovieContext.MoviesDispatch(
      {
        type:actions.ADD_MOVIE_TO_WATCHED,payload:movie
      }
    )}   className="btn"
    disabled={watchedDisable}>Add to Watched</button>

</div>
      </div>

    </div>
  );
};
export default ResultCard; 