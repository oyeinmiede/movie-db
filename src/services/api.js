const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = "https://api.themoviedb.org/3"

export const getTrendingMovies = async () => {
    const res = await fetch(
        `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
    )
    const data = await res.json()
    return data.results
}
export const getMoviedetails = async (id) => {
    const res = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
    )
    const data = await res.json()
    return data
}

export const searchMovies = async (query) => {
    const res = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
    )
    const data = await res.json()
    return data.results
}