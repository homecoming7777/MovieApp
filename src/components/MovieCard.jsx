import { useMovieContext } from "../contexts/movieContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";


function MovieCard({ movie }) {

   const { isFavorite, addTofavorites, RemoveFromFav } = useMovieContext();
   const favorite = isFavorite(movie.id);

   function FavButton(e) {
      e.preventDefault();

      if (favorite) RemoveFromFav(movie.id);
      else addTofavorites(movie);
   }

   return (
      <>
         <div className="w-50 justify-self-center border-white mt-10 bg-gray-900 rounded sm:w-80">
            <div className="{/* MOVIE POSTER */}">
               <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
               <div className="p-4">
                  <div className="text-center text-white sm:text-2xl">
                     <h3>{movie.title}</h3>
                     <p className="pt-2">{movie.release_date?.split("-")[0]}</p>
                  </div>
                  <div className="text-center pt-2 sm:text-2xl">
                     <button>
                        <FontAwesomeIcon onClick={FavButton} icon={faHeart} className={`${favorite ? "text-red-600" : "text-white"}`} />
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </>
   );
}
export default MovieCard;