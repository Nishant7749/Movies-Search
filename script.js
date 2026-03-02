const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const resultDiv = document.getElementById("result");

const apiKey = "ca195a2b";

searchBtn.addEventListener("click", searchMovies);

async function searchMovies() {
    const query = searchInput.value.trim();

    if (!query) return;

    resultDiv.innerHTML = "";
    loadingDiv.textContent = "Searching...";
    errorDiv.textContent = "";

    try {

        const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
        const data = await response.json();

        loadingDiv.textContent = "";

        if (data.Response === "False") {
            errorDiv.textContent = data.Error;
            return;
        }

        displayMovies(data.Search);

    } catch (error) {
        loadingDiv.textContent = "";
        errorDiv.textContent = "Something went wrong!";

    }

}

function displayMovies(movies) {
    resultDiv.innerHTML = "";

    movies.forEach(movie => {

        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = ` <img src = "${movie.Poster !== "N/A" ? movie.Poster : ""}">
                           <h3>${movie.Title}</h3>
                           <p>${movie.Year}</p>`;

        resultDiv.appendChild(card);                   
        
    });
}