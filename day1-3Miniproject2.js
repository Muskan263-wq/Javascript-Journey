console.log("===", "Shopping cart Receipt", "===");
const products = [
  { name: "Shirt", price: 500 },
  { name: "Pent", price: 1200 },
  { name: "Tshirt", price: 500 },
  { name: "Shoes", price: 1500 },
];
for (let product of products) {
  console.log(product.name, "-", "$" + product.price);
}

function calculateTotal(products) {
  let total = 0;
  for (let product of products) {
    total += product.price;
  }
  return total;
}

//discount
function applyDiscount(total) {
  if (total > 2000) {
    total = total - (total * 10) / 100;
  }
  return total;
}
let total = calculateTotal(products);
console.log("Total amount before discount :", "$" + calculateTotal(products));
console.log("Total after discount", "$" + applyDiscount(total));

//count expensive items
function countExpensiveItem(products) {
  let count = 0;
  for (let product of products) {
    if (product.price > 800) {
      count++;
    }
  }
  return count;
}
console.log("Expensive Items :", countExpensiveItem(products));
