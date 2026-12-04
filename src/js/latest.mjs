import { getApiResponse, tmdbDisplayResults } from "./utils.mjs";

const bearerKey = import.meta.env.VITE_TMDB_BEARER;

const endpoint = "https://api.themoviedb.org/3/tv/popular?language=en-US&page=1";

const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${bearerKey}`
  }
};

export function latestMovies() {
  getApiResponse(endpoint, options, tmdbDisplayResults,"latestlist","latestmovie");
};
