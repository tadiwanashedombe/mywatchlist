import { setWatchlist, setLocalStorage, getLocalStorage } from "./utils.mjs";


function getList() {
    const savedlists = getLocalStorage("savedLists");
    return savedlists;
}

export function displaySelectList() {
    const listContainer = document.querySelector(".saved-list-items");

    document.querySelector(".toggle-btn").addEventListener("click", () => {
        listContainer.classList.toggle("hide");
        listContainer.style.textAlign = "center";

        const lists = getList(); 
        renderLists(listContainer, lists);
    });
}

function renderLists(listContainer, lists) {
            
    listContainer.innerHTML = `<p class="message">Select list to save to</p>`;

    lists.forEach(list => {
        listContainer.innerHTML += `
            <li class="saved-list-item" data-list="${list}">
                ${list}
            </li>`;
    });
    document.querySelector(".saved-list-items").addEventListener("click", (e) => {
        const btn = e.target.closest(".saved-list-item");
        if (!btn) return;
        setWatchlist(btn.dataset.list);
    });
}