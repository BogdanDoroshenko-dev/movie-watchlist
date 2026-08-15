import { Link } from 'react-router'
import './Home.css'

const Home =()=>{
    return(
        <div className="home">
            <div className="hero">
                <h1>Your films.<br/>Your list.</h1>
                <p>Search for movies, build your watchlist, track what you've seen.</p>
                <Link to="/search" className="btn btn-add">Start Searching</Link>
            </div>
        </div>
    )
}
export default Home;