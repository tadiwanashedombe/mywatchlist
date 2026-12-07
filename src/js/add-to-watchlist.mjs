import { getLocalStorage, setLocalStorage } from "./utils.mjs";

const key = "watchlist";

export function addToWatchlist(id, from,watchlist=key) {
    
    const storedList = getLocalStorage(watchlist) || { tmdbid: [], tvmazeid: [] };

    const list = storedList[from] || []

    
    if (list.includes(id)) return;
    //    movieAlreadyAded()
    list.push(id);
    

    storedList[from] = list;

    setLocalStorage(watchlist,storedList);
}