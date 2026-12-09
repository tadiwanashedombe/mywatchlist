import { trendingMovies, trendingShows } from "./trending";
import { displayShowInfo } from "./show.mjs";
import { search } from "./search.mjs";
import { latestMovies } from "./latest.mjs";
import { loadHeaderFooter } from "./utils.mjs";
import { getSavedLists } from "./watchlist.mjs";
import { createList } from "./create-list.mjs";
import { selectList } from "./select-list.mjs";

if (document.getElementById("header")) {

    await loadHeaderFooter();
    await search();
    await createList();
    await selectList();
}
if (document.querySelector(".trendinglist")) trendingMovies();

if (document.querySelector(".latest-movies-list")) latestMovies();

if (document.querySelector("#movie-info-container")) displayShowInfo();

if (document.getElementById("watchlist")) getSavedLists();

// trendingShows()