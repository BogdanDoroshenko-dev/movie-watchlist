import { Link } from "react-router";
import {useWatchlist} from '../context/WatchlistContext.jsx'
import './Navbar.css'

function Navbar(){
const { watchlist } = useWatchlist()
const unwatchedCounter = watchlist.filter((film) => !film.watched)

return(
<nav className="navbar">
    <span className="navbar-brand">🎬 Watchlist</span>
    <div className="navbar-links">
        <Link to={'/'}>Home</Link>
        <Link to={'/search'}>Search</Link>
        <Link to={'/watchlist'}>
            Watchlist {unwatchedCounter.length > 0 && <span className="badge">{unwatchedCounter.length}</span>}
        </Link>
    </div>
</nav>
)
}
export default Navbar