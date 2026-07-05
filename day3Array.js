// //array
// // let fruits=["apple","mango","banana"];
// // console.log(fruits[0]);
// // for(let fruit of fruits){
// //     console.log(fruit);
    
// // }

// //operations
// // fruits.push("cherry");
// // console.log(fruits);
// // fruits.pop();
// // console.log(fruits);
// // fruits.unshift("kiwi");
// // console.log(fruits);
// // fruits.shift();
// // console.log(fruits);



// //slice->take part of an array->copies a portion, doesn't change the original:
// // let nums=[1,2,3,4,5,6,7,8];
// // let part=nums.slice(1,4);
// // console.log(part); //2 3 4->index end doen`t print
// // console.log(nums);  //doenot change the original one.


// //splice
// // let num=[1,2,3,4,5,6,7];
// // // num.splice(1,2);   //1 4 5 6 7->2 3 delete
// // // console.log(num);
// // num.splice(1,0,"a","b");   //1 "a" "b" 4 5 6 7 
// // console.log(num);


// //splice operations
// let nums=[1,2,3,4,5];
// let removed=nums.splice(1,0,"a","b","c");
// console.log(removed);   //nothing be removed
// console.log(nums);  //1 "a" "b" "c" 3 4 5
// let part=nums.splice(nums.length,0,6, 7, 8);   //insert at last
// console.log(nums);


// nums.splice(nums.length-1,1);   //pop from end
// console.log(nums);

//MAP->map() — transform every item, return a NEW array
// let nums=[1,2,3,4];
// let doubled=nums.map(n=>n*2);
// console.log(doubled);  
// console.log(nums);



//filter->keep only items that pass a test, return a NEW array
// let nums=[1,2,3,4];
// let even=nums.filter(n=>n%2===0);
// console.log(even);

//reduce()->combine everuything into one value
let nums=[1,2,3,4];
let total=nums.reduce((accumulator,current)=>{
    return accumulator+current;
},0);
console.log(total);  //10


//find()->get frist item matching the condition
let products = [{name: "Shirt", price: 500}, {name: "Shoes", price: 1500}];
let expensive = products.find(p => p.price > 1000);
console.log(expensive); // { name: "Shoes", price: 1500 }











