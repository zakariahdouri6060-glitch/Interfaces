console.log("loading... ");

// array donde pongo el titulos lo que va usar el api para buscar peliculas
const titles = ["batman", "inception", "dune", "spider"];

// guarda las peliculas para usarla en if o otra cosa
const savedMovei = localStorage.getItem("movies");

if (savedMovei !== null) {
    const movies = JSON.parse(savedMovei);

    // El funcion que da peliculas
    renderMovie(movies);

} else {
    let allMovies = [];
    titles.forEach(titulo => {
        fetch(`http://www.omdbapi.com/?s=${titulo}&apikey=97abfb26`)
        .then(response => response.json())
        .then(data => {
        allMovies.push(...data.Search);  
        localStorage.setItem("movies", JSON.stringify(allMovies));
            
            renderMovie(data.Search);
        })
        .catch(error => console.error("Error:", error))
    })
    

    
}

function renderMovie(savedMovei) {
    const moviesPanel = document.querySelectorAll(".moviePanel");
    savedMovei.forEach(movie => {
        if (movie.Poster !== "N/A") {
            const imagen = document.createElement("img");
            imagen.src = movie.Poster;
            moviesPanel[0].appendChild(imagen);
        }
    });
    
    
}
