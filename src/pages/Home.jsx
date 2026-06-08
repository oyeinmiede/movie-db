import { useEffect, useState } from 'react'
import { getTrendingMovies, searchMovies } from '../services/api'
import Header from '../components/Header'
import MovieGrid from '../components/MovieGrid'

const Home = () => {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")

    useEffect(() => {
        const fetchMovies = async () => {
            const data = await getTrendingMovies()
            setMovies(data)
            setLoading(false)
        }
        fetchMovies()
    }, [])

    useEffect(() => {
        const timer = setTimeout(async () => {
            if (!searchTerm.trim()) {
                const trending = await getTrendingMovies()
                setMovies(trending)
                return
            }

            const results = await searchMovies(searchTerm)
            setMovies(results)
        }, 500)

        return () => clearTimeout(timer)
    }, [searchTerm])

    return (
        <div className="home">
            <Header
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
            />
            <div className="content">
                <h2 className="section-title">
                    {searchTerm
                        ? `Results for "${searchTerm}"`
                        : "Trending Movies"
                    }
                </h2>
                {loading ? (
                    <p>Loading movies...</p>
                ) : (
                    movies.length > 0 ? (
                        <MovieGrid movies={movies} />
                    ) : (
                        <div className="empty-state">
                            No movies found.
                        </div>
                    )
                )}
            </div>
        </div>
    )
}

export default Home