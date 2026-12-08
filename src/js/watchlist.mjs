import { getLocalStorage, getMovieInfo } from "./utils.mjs";

const list = "watchlist";
export function displayList(list) {

    const storedList = getLocalStorage("watchlist") || { tmdbid: [], tvmazeid: [] };

    const bearerKey = import.meta.env.VITE_TMDB_BEARER;

    const tmdbOptions = {
        method: 'GET',
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${bearerKey}`
        }
    };



    storedList["tmdbid"].forEach(id => {
        const tmbdEndpoint = `https://api.themoviedb.org/3/movie/${id}?language=en-US`;
        getMovieInfo(tmbdEndpoint, tmdbOptions, displayListItem);
    });;

}
// displayList();
function displayListItem(data) {
    const container = document.querySelector(".mylist");
    // console.log(data["title"])

    const img_path = data.poster_path
        ? `https://image.tmdb.org/t/p/w300${data.poster_path}`
        : "https://placehold.co/300x400?text=No+Poster";
    
        container.innerHTML += `
        <li class="movie">
            <a href="/show/?tmdbid=${data.id}">

                <img src="${img_path}" width="90" height="40" alt="${data.title} poster" loading="lazy">
                
                <div class="details">
                    <p class="rating"> <b>IMDb:</b> ${data.vote_average.toFixed(1)}/10</p>
                    <p class="title">${data.title}</p>
                </div>
                <p class="release-date">${data.release_date}</p>
            </a>
            <img src="../mylist.svg" alt="add to watchlist icon" width="35" height="35" class="add-to-watchlist" data-id="${data.id}">
        </li>

      `;
    
}

// add wathced items to theri own lclstrg