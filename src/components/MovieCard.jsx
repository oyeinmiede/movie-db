import { Link } from 'react-router-dom'

const MovieCard = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.id}`} className='card'>
            <img 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
            />
            <div className="card-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </Link>
    )
}

export default MovieCard
