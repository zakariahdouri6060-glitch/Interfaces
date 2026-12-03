import { renderMovie } from "./funcions.js"

const titles = ["batman", "inception", "dune", "spider", "interestelar"];
const savedMovies = localStorage.getItem("movies");

if (savedMovies !== null) {
    renderMovie(JSON.parse(savedMovies));
} else {
    // hago todas las peticiones y espero a que terminen todas
    Promise.all(
        titles.map(titulo =>
            fetch(`https://www.omdbapi.com/?s=${titulo}&apikey=97abfb26`)
                .then(response => response.json())
                .then(data => data.Search || []) // si no hay resultados, array vacío
        )
    )
    .then(results => {
        const allMovies = results.flat();

        // solo guardo si llegó algo
        if (allMovies.length > 0) {
            localStorage.setItem("movies", JSON.stringify(allMovies));
        }
        renderMovie(allMovies);
    })
    .catch(error => console.error("Error:", error));
}
