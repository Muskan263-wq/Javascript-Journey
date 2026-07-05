//Operators
//arithmetic operators
let a=2;
let b=3;
console.log(a+b);  //5
console.log(a-b);  //-1
console.log(a*b);  //6
console.log(a/b);   //2/3

//assignment operators
let m=2;
let n=2;
console.log(m+=n);  //4
console.log(m-=n);   //2->4-2->2
console.log(m*=n);  //4
console.log(m/=n);  //2
console.log(m%=n);   //0

//Logical AND
let age = 20;
let idProof = true;

// Logical AND checks both conditions
if (age >= 18 && idProof) {
  console.log("Allowed"); 
} else {
  console.log("Not Allowed");  
}

//logical OR
let age = 20;
let idProof = false;

// Logical AND checks both conditions
if (age >= 18 || idProof) {
  console.log("Allowed"); 
} else {
  console.log("Not Allowed");  
}


//bitwise operator
let x = 10; 
let y = 2; 
console.log(x & y);
console.log(x | y);
console.log(x ^ y);
console.log(x<<y);
console.log(x>>y);






