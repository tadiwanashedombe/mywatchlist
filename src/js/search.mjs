import { getApiResponse } from "./utils.mjs";

export function search() {

    const search = document.getElementById("search");
    const resultsContainer = document.getElementById("results");

    search.addEventListener("submit", async (e) => {
        e.preventDefault();

        const searchContent = new FormData(e.currentTarget);

        const query = searchContent.get("searchContent")?.toString().trim();

        if (!query) return;

        resultsContainer.innerHTML = "<p>Searching...</p>";
        ///make animation

        const api = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`;

        const options = {
            Method: "GET",
            Headers: "application/json"
        }

        getApiResponse(api, options, displayResults);

    });

    function displayResults(data) {
        resultsContainer.innerHTML = "";
        resultsContainer.style.display = 'flex';


        // Hide when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search')) {
                resultsContainer.style.display = 'none';
            }
        });



        if (data.length === 0) {
            resultsContainer.innerHTML = "<p>No Results returned</p>";
            return;
        }

        data.forEach(item => {
            const show = item.show;

            const premiered = show.premiered.split("-");

            const premieredDate = premiered[0];

            resultsContainer.innerHTML += `
            <li class="searchResult">
                <a href="/src/show/?tvmazeid=${show.id}" class="searchItem">
        
                    <img src="${show.image["medium"]}" width="40" height="50">
        
                    <p class="name">${show.name}</p>
        
                    <p class="rating"><b>Rating</b> ${show.rating["average"]}</p>
        
                    <p class="dates"><b>Premiered</b> ${premieredDate}</p>
                </a>
            </li>
        `;
        });
    }

}


