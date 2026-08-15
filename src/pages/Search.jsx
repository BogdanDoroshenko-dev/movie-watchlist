import {useWatchlist} from '../context/WatchlistContext.jsx'
import { useState,useEffect } from 'react';
import './Search.css'

const Search =()=>{
    const [query, setQuery]=useState('')
    const [films, setFilms]=useState([])
    const { addToWatchlist, removeFromWatchlist, watchlist } = useWatchlist()

    useEffect(()=>{
        if(query.length<2){ setFilms([]); return }
        const timer=setTimeout(async ()=>{
            const responce=await fetch(`http://www.omdbapi.com/?apikey=a29e751c&s=${query}`)
            const data=await responce.json();
            if(data.Response==='True'){ setFilms(data.Search) }
        },500)
        return ()=>clearTimeout(timer);
    },[query])

    return(
        <div className="search-page">
            <div className="search-header">
                <h1>Find a film</h1>
                <input className="search-input" type="text" value={query} placeholder='Search movies...' onChange={e=>setQuery(e.target.value)} />
            </div>
            <div className="results">
                {films.length > 0 && <span className="results-label">Results for "{query}"</span>}
                <div className="films-grid">
                    {films.map(film=>{
                        const isInWatchlist = watchlist.some(movie=>movie.imdbID===film.imdbID)
                        return(
                            <div key={film.imdbID} className="film-card">
                                <img src={film.Poster} alt={film.Title} />
                                <div className="film-info">
                                    <h3>{film.Title}</h3>
                                    <h4>{film.Year}</h4>
                                    {isInWatchlist
                                        ? <button className="btn btn-remove" onClick={()=>removeFromWatchlist(film)}>Remove from Watchlist</button>
                                        : <button className="btn btn-add" onClick={()=>addToWatchlist({...film,watched:false})}>Add to Watchlist</button>
                                    }
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
export default Search;