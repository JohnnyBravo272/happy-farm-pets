// prices
const duckPrice = 15
const chickenPrice = 20

// function to calculate total
function calculateTotal() {

let duckQty = document.getElementById("duckQty").value
let chickenQty = document.getElementById("chickenQty").value

// calculate totals
let duckTotal = duckQty * duckPrice
let chickenTotal = chickenQty * chickenPrice

let total = duckTotal + chickenTotal

// show result on page
document.getElementById("result").textContent =
"Total price: $" + total

}

// event
document.getElementById("calcBtn").addEventListener("click", calculateTotal)