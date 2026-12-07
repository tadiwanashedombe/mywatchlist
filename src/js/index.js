import { trendingMovies,trendingShows } from "./trending";
import { displayShowInfo } from "./show.mjs";
import { search } from "./search.mjs";
import { latestMovies } from "./latest.mjs";
import { footer } from "./utils.mjs";

if (document.querySelector("#search-form")) search();
if (document.querySelector("#trending")) trending();
if (document.querySelector("#latest")) latest();
footer();
if(document.querySelector("#movie-info-container"))displayShowInfo();
// trendingShows()