
import { useState,useEffect, useContext,createContext } from "react";

const WatchlistContext=createContext();

export function WatchlistProvider({children}){
const [watchlist, setWatchlist]=useState(()=>{
    const saved=localStorage.getItem('watchlist');
    return saved?JSON.parse(saved):[]
})

useEffect(()=>{
localStorage.setItem('watchlist',JSON.stringify(watchlist))    
},

[watchlist])
    const addToWatchlist=(film)=>{
        setWatchlist(prev=>[...prev,film])
    }
    const removeFromWatchlist=(film)=>{
        setWatchlist(prev=>{
            return (prev.filter(movie=>movie.imdbID!==film.imdbID))
        })
    }

    const toggleWatched=(film)=>{
        
        setWatchlist(prev=>prev.map(movie=>movie.imdbID===film.imdbID?{...movie,watched:!movie.watched}:movie))
        
    }


    return (
        <WatchlistContext.Provider value={{watchlist, addToWatchlist, removeFromWatchlist, toggleWatched}}>
            {children}
        </WatchlistContext.Provider>


    )

}

export function useWatchlist(){
    return useContext(WatchlistContext)
}