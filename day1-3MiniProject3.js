//Movie Ticket Booking system
const movies=[
    {title:"KGF", price:300, seatAvailable:5},
    {title:"Lovers", price:350, seatAvailable:5},
    {title:"Leo", price:300, seatAvailable:5},
    {title:"Fall", price:400, seatAvailable:5}
];
for(let movie of movies){
    console.log(movie.title,"-",movie.price,"-",movie.seatAvailable);
}
function bookTicket(movie, numTickets){
    if(numTickets>movie.seatAvailable){
        return "Not enough seats";
    }
  movie.seatAvailable-=numTickets;
    let totalCost=movie.price*numTickets;
    return totalCost;
}
console.log(bookTicket(movies[0],3));

function ageDiscount(totalCost,age=25){
    if(age<12 || age>=60){
        totalCost=totalCost-(totalCost*50/100);
    }
     return totalCost;
   
}
let totalCost=bookTicket(movies[0],2);
console.log(ageDiscount(totalCost));
console.log(ageDiscount(totalCost,10));
console.log(ageDiscount(totalCost,16));
console.log(ageDiscount(totalCost,55));

function findCheapestMovies(movies) {
    let cheapestMovies = [movies[0]];

    for (let i = 1; i < movies.length; i++) {

        if (movies[i].price < cheapestMovies[0].price) {
            cheapestMovies = [movies[i]];
        }
        else if (movies[i].price === cheapestMovies[0].price) {
            cheapestMovies.push(movies[i]);
        }
    }

    return cheapestMovies;
}

console.log("cheapest movies are :",findCheapestMovies(movies));

function bookUntilFull(movie) {
  while (movie.seatAvailable > 0) {
    movie.seatAvailable -= 1;
    console.log("1 seat booked,", movie.seatAvailable, "remaining");
  }
}

bookUntilFull(movies[3]); 