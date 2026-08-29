import React from "react";
import { useMovieContext } from "./context/globalcontext";
import * as actions from "./context/actiontypes"
const MovieControls = ({movie,type})=>{
    const MovieContext=useMovieContext()
    return <div className="inner-card-controls">
        {type === "watchlist"&& (
        <>
        <button onClick={()=>MovieContext.MoviesDispatch ({
            type:actions.ADD_MOVIE_TO_WATCHED,
            payload : movie
        })}    className="ctrl-btn">
<i className="fa-solid fa-eye"/>
        </button>

        <button    onClick={()=> MovieContext.MoviesDispatch ({
            type:actions.REMOVE_MOVIE_FROM_WATCHLIST,
            payload:movie.id
        })}              className="ctrl-btn">
<i className="fa-fw fa fa-times"/>
        </button>

        </>
        )}
{type === "watched"&& (
        <>
        <button    nClick={()=> MovieContext.MoviesDispatch ({
            type:actions.MOVE_TO_WATCHLIST,
            payload:movie
        })}              className="ctrl-btn">
<i className="fa-solid fa-eye-slash"/>
        </button>

        <button 
        onClick={()=> MovieContext.MoviesDispatch ({
            type:actions.REMOVE_MOVIE_FROM_WATCHED,
            payload:movie.id
        })}              
        
        
        className="ctrl-btn">
<i className="fa-fw fa fa-times"/>
        </button>

        </>
        )}


    </div>
}

export default MovieControls;