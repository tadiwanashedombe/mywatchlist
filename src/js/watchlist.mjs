import { getLocalStorage, getMovieInfo, getWatchlist, setLocalStorage, toastMsg } from "./utils.mjs";


const container = document.querySelector("#mylist");
const listsContainer = document.querySelector(".mylist");

const h2 = document.getElementById("mylist-h2");

export function getSavedLists() {
    let lists = getLocalStorage("savedLists");
    if (lists === null) {
        lists = ["watchlist"];
        setLocalStorage("savedLists", lists)
    }
    const listContainer = document.querySelector(".watchlist-list");
    if(!listContainer)return;
    listContainer.innerHTML = "";

    lists.forEach(list => {

        listContainer.innerHTML += `
        <li class="watchlist-list-item" data-list="${list}">
            ${list} 
            <img src="/trash.svg" alt="trash-icon" title="delete '${list}' list" width="15">
        </li>
        `
    });

    listContainer.addEventListener("click", (e) => {

        const btn = e.target.closest(".watchlist-list-item");

        if (!btn) return;

        const listItem = btn.dataset.list;

        if (e.target.matches("img")) {

            localStorage.removeItem(listItem);

            const savedLists = getLocalStorage("savedLists");

            const updatedSavedLists = savedLists.filter(i => i !== listItem);

            setLocalStorage("savedLists", updatedSavedLists);

            toastMsg(`Deleted list "${listItem}"`);

            const currentList = getLocalStorage("currentList");

            if (currentList.includes(listItem)) {
                setLocalStorage("currentList", []);
                
                setLocalStorage("currentList",getWatchlist());

                toastMsg(`Now Saving to "${getWatchlist()}"`);

            }
            getSavedLists();
        } else {
            container.innerHTML = "";
            listsContainer.classList.remove("hide");
            displayList(listItem);
        }
    });
}

export function displayList(list) {

    const storedList = getLocalStorage(list) || { tmdbid: [], tvmazeid: [] };


    if (storedList["tvmazeid"].length == 0 && storedList["tmdbid"].length === 0) {
        h2.textContent = "Empty List";
        return;
    }
    else {
        h2.textContent = list;
    }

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
        getMovieInfo(tmbdEndpoint, tmdbOptions, displayTmdbListItem);
    });

    const tvmazeOptions = {
        method: 'GET',
        headers: {
            Accept: 'application/json',
        }
    };
    storedList["tvmazeid"].forEach(id => {
        const tvmazeEndpoint = `https://api.tvmaze.com/shows/${id}`;
        getMovieInfo(tvmazeEndpoint, tvmazeOptions, displayTvmazeListItem);
    });

}

function displayTvmazeListItem(data) {

    const img_path = data.image["medium"];

    const rating = data.rating?.average != null ?
        `<span id="rating" class="detail">
            <b class="imdb">IMDb</b> ${data.rating.average?.toFixed(2) ?? ""}/10
        </span>` : ""
        ;

    container.innerHTML += `

        <li class="watchlist-movie-item">
            <a href="/show/?tvmazeid=${data.id}" class="watchlist-movie">
                <img  class="poster" src="${img_path}" alt="${data.name} poster" height="100">
                <span class="title">${data.name}</span>
                <span class="rating">
                    ${rating}
                </span>
                
                <ul class="genre">
                        ${data.genres.map(genre => `<li class="tags">${genre}</li>`).join("")}
                </ul>

                <img class="mark-watched" src="/checkmark.svg" alt="checkmark icon" width="25" height="25">
            </a>
        </li>

      `;
}

function displayTmdbListItem(data) {
    const img_path = data.poster_path
        ? `https://image.tmdb.org/t/p/w300${data.poster_path}`
        : "https://placehold.co/100x170?text=No+Poster";

    container.innerHTML += `

        <li class="watchlist-movie-item">
            <a href="/show/?tmdbid=${data.id}" class="watchlist-movie">
                <img  class="poster" src="${img_path}" alt="${data.title} poster" height="100">
                <span class="title">${data.title}</span>
                <span class="rating"><b class="imdb">IMDb</b>${data.vote_average.toFixed(2)}/10</span>
                
                <ul class="genre">
                        ${data.genres.map(genre => `<li class="tags">${genre.name}</li>`).join("")}
                </ul>

                <img class="mark-watched" src="/checkmark.svg" alt="checkmark icon" width="25" height="25">
            </a>
        </li>

      `;

}

// add wathced items to theri own lclstrg