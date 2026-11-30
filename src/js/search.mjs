const search = document.getElementById("search");
const resultsContainer = document.getElementById("results");

search.addEventListener("submit", async (e) => {
    e.preventDefault();

    const searchContent = new FormData(e.currentTarget);
    
    const query = searchContent.get("searchContent")?.toString().trim();

    if (!query) return;

    resultsContainer.innerHTML = "<p>Searching...</p>";///make animation

    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`);

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        displayResults(data);
    }
    catch (error) {
        console.error("Error:", error);
        resultsContainer.innerHTML = '<p>Something went wrong. Please try again.</p>';

    }
});

function displayResults(data){
    resultsContainer.innerHTML = "";
    
    if(data.length === 0){
        resultsContainer.innerHTML = "<p>No Results returned</p>";
        return;
    }
    
    data.forEach(item => {
        const show = item.show;
        const showDiv = document.createElement('div');
        showDiv.style.border = '1px solid #ccc';
        showDiv.style.margin = '10px 0';
        showDiv.style.padding = '10px';

        // The summary contains HTML, so we strip it for safety
        const summary = show.summary ? show.summary.replace(/<[^>]*>?/gm, '') : 'No summary available.';
        
        showDiv.innerHTML = `
            <h3>${show.name}</h3>
            <p><strong>Premiered:</strong> ${show.premiered || 'N/A'}</p>
            <p>${summary}</p>
        `;
        resultsContainer.appendChild(showDiv);
    });
}