import { getParam,getMovieInfo } from "./utils.mjs";

const tmbdbmvid = getParam("tmbdbmvid");
// tvmazeid


// console.log(tmbdbmvid);
getMovieInfo(tmbdbmvid,movieInfo);

export function movieInfo(data) {
    const contaienr = document.getElementById("movie-info-container");

    const img_path = data.poster_path
        ? `https://image.tmdb.org/t/p/w500${data.backdrop_path}`
        : "https://placehold.co/900x500?text=No+Poster";

    

    contaienr.innerHTML = `
        <h2>${data.title}</h2>

            <span id="tagline">${data.tagline}</span>

            <img src="${img_path}" alt="${data.title} movie-poster" id="movie-poster" width="900" height="500" fetchpriority="high">

            <span id="details">
                
                <span id="collection" class=" detail tags" id="belongs-to-collection">
                    ${data.belongs_to_collection?.name ?? ""}
                </span>

                <span class="detail" id="genre">
                    <b>Genre</b>
                    <ul>
                        ${
                            data.genres.map(genre =>`<li class="tags">${genre.name}</li>`).join("")
                        }
                    </ul>
                </span>
                
                <span id="release-date" class="detail">
                    <b>Release Date </b>
                    <span class="tags movie-info-release-date">${data.release_date}</span>
                </span>
                
                <span id="status" class="detail ">
                <b>Status </b>
                    <span class="${data.status.toLowerCase()} tags"> ${data.status}</span> 
                </span>
                
                <span id="rating" class="detail"><b class="imdb">IMDb</b> ${data.vote_average.toFixed(2)}/10</span>
                
                <span id="budget" class="detail"> 
                    <b>Budget </b>
                    <b class="budget tags" >
                        <b id="dollar-sign">$</b>
                        ${data.budget.toLocaleString("en-US")}
                    </b> 

                </span>
                
                <img src="../mylist.svg" alt="add to watchlist icon" width="35" height="35" id="add-to-watchlist">

                <span class="detail" id="summary">
                    ${data.overview}
                </span>
            </span>
    `;

    if(data.belongs_to_collection === null){
        document.getElementById("collection").style.display = "none"
    }

}

// movieInfo();
