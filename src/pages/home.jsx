import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, searchMovies } from "../services/api";


function Home() {

   const [searchQuery, setSearchQuery] = useState("");

   const [movies, setMovies] = useState([]);

   const [error, setError] = useState(null);

   const [loading, setLoading] = useState(true);

   useEffect(() => {
      const loadPopularMovies = async () => {
         try {
            const popularMovies = await getPopularMovies();
            setMovies(popularMovies)
         } catch (error) {
            console.log(error);
            setError("failed to load movies...")
         }
         finally {
            setLoading(false)
         }
      }
      loadPopularMovies();
   }, []);


   const handleSearch = async (e) => {
      e.preventDefault();
      if (!searchQuery) return
      if (loading) return

      setLoading(true);
      try {
         const searchResults = await searchMovies(searchQuery)
         setMovies(searchResults)
         setError(null)
      }
      catch (error) {
         console.log(error);
         setError("Failed to search movies...")
      }
      finally {
         setLoading(false);
      }
   };


   return (
      <>
         <div className="pb-10">
            <form action="" onSubmit={handleSearch} className="m-10">
               <div className="grid grid-cols-1  md:flex md:justify-center gap-10">
                  <input className="bg-gray-700 p-3 outline-0 rounded flex justify-self-center w-70 sm:w-100 text-white md:w-100"
                     type="text"
                     placeholder="Search for movies..."
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="flex justify-self-center mt-4">
                     <button class="group relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-red-950 font-medium text-neutral-200 transition-all duration-300 hover:w-32"><div class="inline-flex whitespace-nowrap opacity-0 transition-all duration-200 group-hover:-translate-x-3 group-hover:opacity-100">Search</div><div class="absolute right-3.5"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5"><path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path></svg></div></button>
                  </div>
               </div>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? <div className="text-white text-center">Loading...</div> : (
               <div className="grid grid-cols-1 md:grid md:grid-cols-2 lg:grid lg:grid-cols-3">
                  {movies.map((movie) => (
                     (
                        <MovieCard movie={movie} key={movie.id} />
                     )
                  )
                  )
                  }
               </div>
            )}

         </div>
      </>
   );
}
export default Home;