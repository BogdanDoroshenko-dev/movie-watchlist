import { Link } from "react-router";

function Navbar(){
return(
<nav>
    <Link to={'/'}>Home</Link>
    <Link to={'/search'}>Search</Link>
    <Link to={'/watchlist'}>Watchlist</Link>
</nav>

    )
}
export default Navbar