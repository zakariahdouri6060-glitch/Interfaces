console.log("loading... ");



const savedMovei = localStorage.getItem("data");

if (savedMovei !== null) {
    const data = JSON.parse(savedMovei);
    console.log(data.Title);
    console.log(data.Poster);
} else {
    fetch("http://www.omdbapi.com/?i=tt3896198&apikey=97abfb26")
    .then(response => response.json())
    .then(data => {

        localStorage.setItem("data", JSON.stringify(data));
        savedMovei;
        console.log("you cant use this")
        /*console.log(data);  
        console.log(data.Title);
        console.log(data.Poster)*/
    })
    .catch(error => console.error("Error:", error));
}


