import {useWatchlist} from '../context/WatchlistContext.jsx'
import { Link } from "react-router";
import './Watchlist.css'

const Watchlist =()=>{
const { toggleWatched, removeFromWatchlist, watchlist } = useWatchlist()

if(watchlist.length===0){
    return(
        <div className="watchlist-empty">
            <h2>Your watchlist is empty.</h2>
            <Link to={'/search'} className="btn btn-add">Search for films</Link>
        </div>
    )
}

return(
    <div className="watchlist-page">
        <h1>Your Watchlist</h1>
        <div className="watchlist-grid">
            {watchlist.map(film=>(
                <div key={film.imdbID} className={`film-card ${film.watched ? 'watched' : ''}`}>
                    <img src={film.Poster} alt={film.Title} />
                    <div className="film-info">
                        <h3>{film.Title}</h3>
                        <h4>{film.Year}</h4>
                        <span className="watched-status">{film.watched ? '✓ Watched' : 'Unwatched'}</span>
                        <div className="film-actions">
                            <button className="btn btn-toggle" onClick={()=>toggleWatched(film)}>
                                {film.watched ? 'Mark as Unwatched' : 'Mark as Watched'}
                            </button>
                            <button className="btn btn-remove" onClick={()=>removeFromWatchlist(film)}>Remove</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
)
}
export default Watchlist;