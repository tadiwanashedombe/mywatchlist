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
    data.results.forEach(movie => {
        const img_path = movie.poster_path
            ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
            : "https://placehold.co/300x400?text=No+Poster";
        container.innerHTML += `
        <li class="${listItem} movie">
            <a href="/show/?tmbdbmvid=${movie.id}">

                <img src="${img_path}" width="300" height="400" alt="${movie.title} poster" loading="lazy">
                
                <div class="details">
                    <p class="rating"> <b>IMDb:</b> ${movie.vote_average.toFixed(1)}/10</p>
                    <p class="title">${movie.title}</p>
                </div>
                <p class="release-date">${movie.release_date}</p>
            </a>
        </li>
      `;
    });
}

export function getParam(param) {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  const id = urlParams.get(param)
  return id;
}

export function footer(){
    const footer = document.querySelector(".footer");
    footer.innerHTML = `
        &copy;${new Date().getFullYear()} &middot; MY WATCHLIST &middot; Tadiwanashe Dombe

    `;
}


export async function getMovieInfo(id,callback) {
    const endpoint = `https://api.themoviedb.org/3/movie/${id}?language=en-US`;

    const bearerKey = import.meta.env.VITE_TMDB_BEARER;

    const options = {
        method: 'GET',
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${bearerKey}`
        }
    };

    try {

        const response = await fetch(endpoint, options);

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();

        callback(data);

        console.log(data);
    } catch (err) {
        console.error("Error : ", err)
    }

}