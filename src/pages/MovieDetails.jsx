import { useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react"
import { getMoviedetails } from "../services/api"

const MovieDetails = () => {
    const { id } = useParams()

    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchMovie = async () => {
            const data = await getMoviedetails(id)
            setMovie(data)
            setLoading(false)
        }
        fetchMovie()
    }, [id])

    if (loading) {
        return <p>Loading movie...</p>
    }

    return (
        <div className="details-page">
            <div
                className="backdrop"
                style={{
                    backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
                }}
            />
            <div className="details-content">
                <Link to="/" className="back-btn">← Back</Link>
                <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="poster"
                />

                <div className="movie-meta">
                    <h1>{movie.title}</h1>
                    <p>
                        {movie.release_date?.split("-")[0]} • ⭐{" "}
                        {movie.vote_average.toFixed(1)}
                    </p>
                    <p>{movie.overview}</p>
                </div>
            </div>
        </div>
    )
}

export default MovieDetails