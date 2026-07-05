let inventory=[
    {name:"Laptop",price:50000,category:"Electronic",inStock:true},
    {name:"Shirt",price:600,category:"Clothing",inStock:true},
    {name:"Bike",price:80000,category:"Vehicle",inStock:false},
    {name:"Tablet",price:20000,category:"Electronic",inStock:true},
    {name:"Books",price:1000,category:"Stationary",inStock:true}
];
for(let product of inventory){
   console.log(product);
   
}
let availableProducts=inventory.filter(p=>p.inStock==true);
console.log("Available products :",availableProducts);

let productsName=inventory.map(p=>p.name);
console.log("Products Names :",productsName);

let discountPrice=inventory.map(p=>({name:p.name,price:p.price*0.9}));
console.log("Discount Prices :",discountPrice);

let totalInventoryValue=inventory.reduce((accumulator,current)=>{
    return accumulator+current.price;
},0);
console.log("total Inventory value :",totalInventoryValue);

let firstElectronic=inventory.find(p=>p.category==="Electronic");
console.log("First Electronic items :",firstElectronic);

let expensiveItems=inventory.filter(p=>p.price>10000);
console.log("Expensive Items :",expensiveItems);



console.log(inventory);
