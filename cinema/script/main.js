console.log("loading... ");



const savedMovei = localStorage.getItem("data");

if (savedMovei !== null) {
    const data = JSON.parse(savedMovei);
    console.log(data.Title);
    console.log(data.Poster);

    renderMovie(data);

} else {
    fetch("http://www.omdbapi.com/?i=tt3896198&apikey=97abfb26")
    .then(response => response.json())
    .then(data => {

        localStorage.setItem("data", JSON.stringify(data));
        renderMovie(data);
    })
    .catch(error => console.error("Error:", error));

    
}

function renderMovie(data) {
    const moviesPanel = document.querySelectorAll(".moviePanel");
    const imagen = document.createElement("img");
    imagen.src = data.Poster;
    moviesPanel[0].appendChild(imagen);
}
