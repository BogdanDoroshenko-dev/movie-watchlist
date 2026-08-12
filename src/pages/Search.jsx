import {useWatchlist} from '../context/WatchlistContext.jsx'
import { useState,useEffect } from 'react';

const Search =()=>{

    const [query, setQuery]=useState('')
    const [films, setFilms]=useState([])

    const { addToWatchlist, removeFromWatchlist, watchlist } = useWatchlist()

    useEffect(()=>{
        if(query.length<2){
            setFilms([]);
            return
        }

           const timer=setTimeout(async ()=>{
            const responce=await fetch(`http://www.omdbapi.com/?apikey=a29e751c&s=${query}`)
            const data=await responce.json();
            if(data.Response==='True'){
                setFilms(data.Search)
            }
           },500) 
           return ()=>clearTimeout(timer);
        
    }



    ,[query])



    return(
        <>
  <input type="text" value={query} placeholder='Search movies...' onChange={e=>setQuery(e.target.value)} />
     <div>
        <span>Results:</span>
        <div>
            {films.map(film=>{
                const isInWatchlist= watchlist.some(movie=>movie.imdbID===film.imdbID)
             return(
                
                <div key={film.imdbID}>
                    
                 <img src={film.Poster} alt={film.Title} />   
                 <h3>{film.Title}</h3> 
                 <h4>{film.Year}</h4>
                 
                 {isInWatchlist?<button onClick={()=>removeFromWatchlist({...film,watched:false})}>Remove from Watchlist</button>:
                 <button onClick={()=>addToWatchlist({...film,watched:false})}>Add to Watchlist</button>}
                 
                </div>
               
            )

            }
            
            
      
            )}
        </div>
        
        </div>   
        </>
    )
}
export default Search;