export function renderMovie(movies) {
    const moviesPanel = document.querySelector(".moviePanel");

    movies.forEach(movie => {
        if (movie.Poster !== "N/A") {
            const card = document.createElement("div");
            const imagen = document.createElement("img");
            const titulo = document.createElement("p");

            imagen.onerror = () => {
                card.remove();
            };

            imagen.src = movie.Poster;
            imagen.alt = movie.Title;
            titulo.textContent = movie.Title;

            card.append(imagen, titulo);
            moviesPanel.appendChild(card);
        }
    });
}