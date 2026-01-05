import { Link } from "react-router-dom";

function NavBar(){
   return(
      <>
         <nav className="flex justify-between p-2 py-3 bg-black w-full sm:py-7 sm:p-4 ">
            <div>
               <Link to="/" className="text-2xl font-semibold capitalize text-red-800 sm:text-5xl">movie App</Link>
            </div>
            <div className="flex gap-3 pt-2 lg:gap-15 text-white">
               <Link className="sm:text-3xl" to="/"><button role="link" class="relative after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-red-800 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100">Home</button></Link>
               <Link className="sm:text-3xl" to="/favorites"><button role="link" class="relative after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-red-800 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100">Favorites</button></Link>
            </div>
         </nav>
      </>
   );
}
export default NavBar;