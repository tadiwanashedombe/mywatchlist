export async function getApiResponse(endpoint,displayResults){
    try {
        const response = await fetch(endpoint);

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        displayResults(data);
    }
    catch (error) {
        console.error("Error:", error);
        resultsContainer.innerHTML = '<p>Something went wrong. Please try again.</p>';

    }
}