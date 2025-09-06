// Create an array named bodegaItems that contains at least 5 grocery items as strings
//Example Output

let bodegaItems = ["bananas", "bread", "peanut butter", "tea", "pizza"]; // 5 grocery items
let itemPrices = [0.99, 2.50, 4.75]; // 3 example prices

console.log("Bodega Items:", bodegaItems); // Log the entire array of grocery items
console.log("Item Prices:", itemPrices); // Log the enstire array of prices
console.log("Selected Items:", bodegaItems[0], bodegaItems[2], bodegaItems[4]); // Log three individual items

// print the totals combined price of the two selected prices

console.log("Selected Prices:", itemPrices[0], itemPrices[2]); // Log two prices
let totalPrice = itemPrices[0] + itemPrices[2];
console.log("Total Price of Selected Items: $", totalPrice.toFixed(2)); // Log the total of the two selected prices
