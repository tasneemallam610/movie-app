import axios from "axios";
import "./add.css"
import { useEffect, useState } from "react";
import ResultCard from "./ResultCard";

const Add = () => {
  const [searchValue, setSearchValue] = useState("");
  const [movies,setMovies]=useState([]);

  useEffect(() => {
    if (searchValue.trim() === "") return;

    axios
      .get("https://api.themoviedb.org/3/search/movie", {
        params: {
          api_key: "9e2e6b69d54f3378c90387c105ed7887",
          query: searchValue,
        },
      })
      .then((response) => {
        if(response.data.results){
            setMovies(response.data.results);
        }
      })
      .catch((error) => console.log(error));
  }, [searchValue]);

  return (
    <div className="add-page">
      <div className="container">
        <div className="add-content">
          <div className="input-container">
            <input
              type="text"
              placeholder="Search for a movie"
              value={searchValue}
              onChange={(e) => {
                setSearchValue(e.target.value);
              }}
            />
          </div>

          {
            movies.length > 0 && 
            <ul className="results">
{
    movies.map((movie)=> <li key={movie.id}>{<ResultCard movie={movie}/>}</li>)
}
            </ul>
          }
        </div>
      </div>
    </div>
  );
};

export default Add;