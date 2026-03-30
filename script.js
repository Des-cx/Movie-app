const searchToggle = document.getElementById('search');
const searchInput = document.getElementById('search-input');

searchToggle.addEventListener('click',function(){
    searchInput.classList.toggle('active');
});
function getUserInput (){
    searchInput.addEventListener('keydown', function(event){
        if(event.key === "Enter"){
            const searchData = searchInput.value;
        searchedMovie(searchData)
        }
    })
}
getUserInput()
async function searchedMovie(searchData) {
    const url = `http://www.omdbapi.com/?apikey=a8042770&s=${searchData}`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.Response === "True"){
        displayData(data.Search)
    } else{
       const container = document.getElementById("movies-container")
       container.innerHTML =`<h1> Movie Not Found </h1>`
    }
}
function displayData(data){
   let container =  document.getElementById("movies-container");
   container.innerHTML = "";
   const movieList = data.Search;
   movieList.forEach( function(movie){
    const movieCard = document.createElement('div');
    movieCard.classList.add('card');
    movieCard.innerHTML= `
    <h1>Title: ${movie.Title}</h1>
    <p> year: ${movie.Year}</P>
    <img src ="${movie.Poster}">`
    container.appendChild(movieCard);
   });
}