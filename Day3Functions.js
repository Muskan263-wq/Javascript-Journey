// function add(a,b){
//     console.log(a+b);
// }
// add(2,2);   //4
// add(2.3,4.5);  //6.8
// add("muskan","bhatia")  //concatenate

//Arrow Functions

// const greet=(name)=>{
//     return "Hello," +name;
// };
// console.log( greet("muskan"));

// const greet=(name)=>{
//     return "Hello"+ name;
// }
// console.log(greet("muskan"));



function multiply(a, b = 2) {
  return a * b;
}

console.log(multiply(5));   //10
console.log(multiply(5, 3)); //15

const square = n => n * n;   //16
console.log(square(4));
