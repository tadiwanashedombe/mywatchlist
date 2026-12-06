import { getApiResponse, tmdbDisplayResults } from "./utils.mjs";

const bearerKey = import.meta.env.VITE_TMDB_BEARER;
console.log("token:", bearerKey ? bearerKey.slice(0, 10) + "..." : bearerKey);
const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${bearerKey}`
  }
};

const endpoint = "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1"


export function trendingMovies() {
  getApiResponse(endpoint, options, tmdbDisplayResults,"trendinglist","trendingmovie");
};



const showsendpoint = "https://api.themoviedb.org/3/tv/popular?language=en-US&page=1";


export function trendingShows() {
  getApiResponse(showsendpoint, options, tmdbDisplayResults,"latestlist","latestmovie");
};

