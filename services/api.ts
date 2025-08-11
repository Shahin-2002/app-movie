export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_API_KEY,
    Headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_API_KEY}`
    }
}

export const fetchPopularMovies = async ({query} : {query : string})=>{
    const endpoint =  query ?
    `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const response = await fetch(endpoint , {
        method: 'GET',
        headers: TMDB_CONFIG.Headers,
    })

    if(!response.ok) {
        throw new Error('Failed to fetch movies' , response.statusText);
    }

    const data = await response.json();
    return data.results;

}

export const fetchMoviesDetails = async (movieId : string) : Promise<MovieDetails> => {
    try {

        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`, {
            method: 'GET',
            headers: TMDB_CONFIG.Headers,
        })

        if(!response.ok) {
            throw new Error('Failed to fetch movie details');
        }

        const data = await response.json();
        return data;

    } catch (err) {

        console.error('Error fetching movie details:', err);
        throw err;
        
    }
}

// const url = 'https://api.themoviedb.org/3/keyword/keyword_id/movies?include_adult=false&language=en-US&page=1';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer '
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));