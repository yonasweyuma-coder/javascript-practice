function addMovie(movies){
 const moviess = ["Stranger Things", "Cobra Kai", "Outer Banks"];
 moviess.unshift(movies)
 return moviess;
}
const result = addMovie("prison break");
console.log(result);


function searchMovie(Moviee){
   const moviesss = ["Stranger Things", "Cobra Kai", "Outer Banks"];
   moviesss.includes(Moviee);
    return moviesss.includes(Moviee);
}
const searchbar=searchMovie("Cobra Kai");
console.log(searchbar);

function findmovie(film) {
    const films = ["Stranger Things", "Cobra Kai", "Outer Banks"];

    const resultt = films.filter(function(movie) {
        // Your condition goes here
        return movie === film
    });

    return resultt;
}

const theFilm = findmovie("Cobra Kai");
console.log(theFilm);

function findBigNumbers(numbers) {
    // Your code here
    const resulttt=numbers.filter(function(Bignumber){
        return Bignumber>50;
    });
    return resulttt
}

console.log(findBigNumbers([10, 60, 30, 80, 90]));

function findEvenNumbers(numberss){
    const Evens=numberss.filter(function(Final){
        if(Final%2===0){
            return true;
        }

    });
    return Evens;
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8]));

function getLongMovieTitles(movier) {
const Longmovies=movier.filter(function(long){
    return long.length >8;
});
return Longmovies;
}

const movier = ["Titanic", "Cobra Kai", "Interstellar", "Jaws"];

console.log(getLongMovieTitles(movier));

function getMoviesStartingWith(movies1){
const MoviesStarting=movies1.filter(function(Starting){
    return Starting[0]==="T";
});
return MoviesStarting;
}
const movies1 = ["Titanic", "Cobra Kai", "Interstellar", "Jaws"];
console.log(getMoviesStartingWith(movies1));

function GetMoviesStartingWith(Movies,letter){
   const First=Movies.filter(function(Movies1){
    return Movies1[0]===letter;
   });
   return First;
}
const Movies = ["Titanic", "Cobra Kai", "Interstellar", "Jaws"];
console.log(GetMoviesStartingWith(Movies, "C"));
