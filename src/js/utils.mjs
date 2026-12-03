export async function getApiResponse(endpoint, options, displayResults) {
    try {
        const response = await fetch(endpoint, options);

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        displayResults(data);
    }
    catch (error) {
        console.error("Error:", error);
    }
}