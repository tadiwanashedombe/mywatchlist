import { getApiResponse } from "./utils.mjs";

const bearerKey = import.meta.env.VITE_TMDB_BEARER;

const endpoint = "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1"

const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${bearerKey}`
  }
};

export function trendingMovies() {
  getApiResponse(endpoint, options, displayResults);

  function displayResults(data) {
    const container = document.querySelector(".trendinglist");

    container.innerHTML = "";
    data.results.forEach(movie => {

      container.innerHTML += `
        <li class="trendingmovie">
            <a href="#">

                <img src="https://image.tmdb.org/t/p/w300${movie.poster_path}" width="300" height="400" alt="${movie.title} poster">
                
                <div class="details">
                    <p class="rating"> <b>IMDb:</b> ${movie.vote_average.toFixed(1)}/10</p>
                    <p class="title">${movie.title}</p>
                </div>
            </a>
        </li>
      `;
    });
  }
}

trendingMovies();