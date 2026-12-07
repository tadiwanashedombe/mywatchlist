import { trendingMovies,trendingShows } from "./trending";
import { displayShowInfo } from "./show.mjs";
import { search } from "./search.mjs";
import { latestMovies } from "./latest.mjs";
import { footer } from "./utils.mjs";
import { addToWatchlist } from "./add-to-watchlist.mjs";

if (document.querySelector("#search-form")) search();
if (document.querySelector("#trending")) trending();
if (document.querySelector("#latest")) latest();
footer();
if(document.querySelector("#movie-info-container"))displayShowInfo();
if(document.getElementById("add-to-watchlist")) addToWatchlist();

// trendingShows()