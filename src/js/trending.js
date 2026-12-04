import { getApiResponse, tmdbDisplayResults } from "./utils.mjs";

const bearerKey = import.meta.env.VITE_TMDB_BEARER;

const endpoint = "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1"

const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${bearerKey}`
  }
};

export function trendingMovies() {
  getApiResponse(endpoint, options, tmdbDisplayResults,"trendinglist","trendingmovie");
};
