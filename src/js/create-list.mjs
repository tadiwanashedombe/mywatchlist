import { getLocalStorage, getParam } from "./utils.mjs";


export function createList() {
    const formContainer = document.querySelector(".createNewList");
    const showFormbtn = document.querySelector("#createList");

    showFormbtn.addEventListener("click", () => {
        formContainer.classList.toggle("hide");
    });

    formContainer.addEventListener("submit", (e) => {
        e.preventDefault();

        const searchForm = new FormData(e.currentTarget);

        const query = searchForm.get("listname")?.toString().trim();

        if (!query) return;

        let savedlists = getLocalStorage("savedLists");
        
        savedlists.push(query);
        
        console.log(savedlists);
    });
}