import { useMovieContext } from "../contexts/movieContext";
import MovieCard from "../components/MovieCard";

function Favorites() {

   const { favorites } = useMovieContext();

   if (favorites) {
      return (
         <div className="pb-10">
            <h2 className="text-white text-3xl text-center uppercase mt-10">your favorites</h2>
      <div className="grid grid-cols-1 md:grid md:grid-cols-2 lg:grid lg:grid-cols-3">
         {favorites.map((movie) => (
            (
               <MovieCard movie={movie} key={movie.id} />
            )
         )
      )
   }
      </div>
   </div>
      )
   }

   else if(!favorites){
      return (
         <>
         <div className="text-center text-white text-3xl">
            <h2>no favorites movies yet</h2>
            <p>start adding movies</p>
         </div>
      </>
   );
}
}
export default Favorites;