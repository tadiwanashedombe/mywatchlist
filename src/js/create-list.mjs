import { getLocalStorage, setLocalStorage, setWatchlist, toastMsg } from "./utils.mjs";
import { getSavedLists } from "./watchlist.mjs";

export function createList() {
    const formContainer = document.querySelector(".createNewList");
    const showFormbtn = document.querySelector("#createList");

    showFormbtn.addEventListener("click", () => {
        formContainer.classList.toggle("hide");

        document.querySelector("#listname").focus();
    });

    formContainer.addEventListener("submit", (e) => {
        e.preventDefault();

        const searchForm = new FormData(e.currentTarget);

        const query = searchForm.get("listname")?.toString().trim();

        if (!query) return;

        let savedlists = getLocalStorage("savedLists");
        if (savedlists.includes(query)) {
            toastMsg(`List "${query}" already exists`);
            return;
        }
        savedlists.push(query);

        setWatchlist(query);

        toastMsg(`List created. Now saving to "${query}"`);

        setLocalStorage("savedLists", savedlists);

        formContainer.classList.add("hide");

        getSavedLists();
    });
}