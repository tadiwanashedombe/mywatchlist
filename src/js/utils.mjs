import { getSavedLists } from "./watchlist.mjs";
export async function getApiResponse(endpoint, options, displayResults, listContainer, listItem) {
    try {
        const response = await fetch(endpoint, options);

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        // console.log(data);
        displayResults(data, listContainer, listItem);
    }
    catch (error) {
        console.error("Error:", error);
    }
}

export function tmdbDisplayResults(data, listContainer, listItem) {
    const container = document.querySelector(`.${listContainer}`);

    container.innerHTML = "";

    container.innerHTML = data.results.map(movie => {

        const img_path = movie.poster_path
            ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
            : "https://placehold.co/300x400?text=No+Poster";
        return `
        <li class="${listItem} movie">
            <a href="/show/?tmdbid=${movie.id}">

                <img src="${img_path}" width="300" height="400" alt="${movie.title} poster" loading="lazy">
                
                <div class="details">
                    <p class="rating"> <b>IMDb:</b> ${movie.vote_average.toFixed(1)}/10</p>
                    <p class="title">${movie.title}</p>
                </div>
                <p class="release-date">${movie.release_date}</p>
            </a>
            <img src="../mylist.svg" alt="add to watchlist icon" width="35" height="35" class="add-to-watchlist" data-id="${movie.id}">
        </li>

      `;

    }).join("");
    container.addEventListener("click", (e) => {
        // e.preventDefault();

        
        const btn = e.target.closest(".add-to-watchlist");
        
        if (!btn) return;
        
        const id = Number(btn.dataset.id);

        addToWatchlist(id, "tmdbid");

    });

}

export function getParam(param, method = "get") {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const id = urlParams[method](param);
    return id;
}


export async function getMovieInfo(endpoint, options, callback) {

    try {

        const response = await fetch(endpoint, options);

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();

        callback(data);

    } catch (err) {
        console.error("Error : ", err)
    }
}

export function setLocalStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
}
export function getLocalStorage(key) {
    return JSON.parse(localStorage.getItem(key));
}


export function addToWatchlist(id, from, watchlist = getWatchlist()) {

    const storedList = getLocalStorage(watchlist) || { tmdbid: [], tvmazeid: [] };


    const list = storedList[from] || []

    if (list.includes(id)){
        toastMsg(`Already added`); return;
    }
    list.push(id);

    toastMsg(`Added to ${watchlist}`);

    storedList[from] = list;

    setLocalStorage(watchlist, storedList);

    let savedLists = getLocalStorage("savedLists");
    
    if(savedLists.includes(watchlist))return;

    savedLists.push(watchlist);

    setLocalStorage("savedLists",savedLists);

}

export function setWatchlist(watchlist) {
    setLocalStorage("currentList",watchlist);
    toastMsg(`Now saving to ${watchlist}`);
}

export function getWatchlist() {
    const current = getLocalStorage("currentList");
    return (current && current.length) ? current :  "watchlist";
}

let toastTimeout;

export function toastMsg(msg, duration = 3000) {
    document.getElementById("toastmsg")?.remove();
    clearTimeout(toastTimeout);

    const toast = document.createElement("span");

    toast.id = "toastmsg";

    toast.setAttribute("role", "status");

    toast.setAttribute("aria-live", "polite");

    toast.textContent = msg;

    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
        toast.addEventListener("transitionend", () => toast.remove(), { once: false });
    }, duration);
}
export function renderWithTemplate(templateFn, parentElement) {
    parentElement.innerHTML = templateFn;
}

export async function loadTemplate(path) {
    const response = await fetch(path);
    const template = await response.text();
    return template;
}

export async function loadHeaderFooter() {
    const header = await loadTemplate("/partials/header.html");

    const headerTemplate = document.getElementById("header");
    const footerTemplate = document.getElementById("footer");

    renderWithTemplate(header, headerTemplate);

    footerTemplate.innerHTML = `
      &copy;${new Date().getFullYear()} &middot; MY WATCHLIST &middot; Tadiwanashe Dombe

  `;

}


