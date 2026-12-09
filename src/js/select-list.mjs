import { setWatchlist,setLocalStorage, getLocalStorage } from "./utils.mjs";


export function selectList() {
    const listContainer = document.querySelector(".saved-list-items");

    if(!listContainer)return;
    let lists = getLocalStorage("savedLists");

    if (lists === null) {
        lists = ["watchlist"];
        setLocalStorage("savedLists", lists)
    }

    document.querySelector(".toggle-btn")
    .addEventListener("click", (e) => {
        listContainer.classList.toggle("hide");
        listContainer.style.textAlign = "center";
    });


    lists.forEach(list => {
        listContainer.innerHTML += `
            <li class="saved-list-item" data-list="${list}">
                ${list}
            </li>
            `
    });

    listContainer.addEventListener("click", (e) => {

        const btn = e.target.closest(".saved-list-item");

        const listItem = btn.dataset.list;

        if (!btn) return;

        setWatchlist(listItem);
    });
}