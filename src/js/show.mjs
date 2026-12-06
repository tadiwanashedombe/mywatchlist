import { getParam } from "./utils.mjs";

const tmbdbmvid = getParam("tmbdbmvid");
// tvmazeid


export async function getMovieInfo(id) {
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

        // movieInfo(data);

        console.log(data);
    } catch (err) {
        console.error("Error : ", err)
    }

}
// console.log(tmbdbmvid);
getMovieInfo(tmbdbmvid);

export function movieInfo(data) {

}

// movieInfo();
