import { trendingMovies,trendingShows } from "./trending";
import { displayShowInfo } from "./show.mjs";
import { search } from "./search.mjs";
import { latestMovies } from "./latest.mjs";
import { loadHeaderFooter } from "./utils.mjs";


if (document.querySelector(".trendinglist")) trendingMovies();

if (document.querySelector(".latest-movies-list")) latestMovies();

if(document.querySelector("#movie-info-container"))displayShowInfo();

if(document.getElementById("header"))  await loadHeaderFooter();
if (document.querySelector("#search")) search();

// trendingShows()