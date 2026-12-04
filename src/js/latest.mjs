import { getApiResponse, tmdbDisplayResults } from "./utils.mjs";

const bearerKey = import.meta.env.VITE_TMDB_BEARER;

const moviesendpoint = `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=2&primary_release_year=2026&sort_by=popularity.desc`;

const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${bearerKey}`
  }
};

export function latestMovies() {
  getApiResponse(moviesendpoint, options, tmdbDisplayResults,"latest-movies-list","latestmovie");
};

latestMovies();
