import {useWatchlist} from '../context/WatchlistContext.jsx'
import { useState } from 'react';
import { Link } from "react-router";


const Watchlist =()=>{

const { toggleWatched, removeFromWatchlist, watchlist } = useWatchlist()


if(watchlist.length===0){
     return(
        <>
  <span>Your watchlist is empty. <br></br>
    <Link to={'/search'}>Search for films!</Link></span>
        
        </>
    )   
}
else{
    return(
        <div>
            
            {watchlist.map(film=>(
                              
                <div key={film.imdbID}>
                    
                 <img src={film.Poster} alt={film.Title} />   
                 <h3>{film.Title}</h3> 
                 <h4>{film.Year}</h4>
                 
                <button onClick={()=>toggleWatched(film)}>{film.watched?'Mark as Unwatched':'Mark as Watched'}</button>

                 <button onClick={()=>removeFromWatchlist(film)}>Remove from Watchlist</button>
                 
                 
                </div> 
            ))}
        </div>
    )
}

}
export default Watchlist;