import { getLocalStorage, setLocalStorage, setWatchlist, toastMsg } from "./utils.mjs";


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
        setWatchlist(query);
        toastMsg(`List created. Now saving to ${query}`);
        console.log(savedlists);
        setLocalStorage("savedLists",savedlists);
    });
}