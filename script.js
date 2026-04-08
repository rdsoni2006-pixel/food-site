// SCROLL TO MENU

document.getElementById("orderBtn")
.addEventListener("click", function () {

document.getElementById("menu")
.scrollIntoView({
behavior: "smooth"
});

});


// SELECT ELEMENTS

let cartButtons =
document.querySelectorAll(".add-cart");

let cartItems =
document.getElementById("cart-items");

let totalItems =
document.getElementById("total-items");

let totalPriceDisplay =
document.getElementById("total-price");

let cartCount =
document.getElementById("cart-count");

let cartIcon =
document.getElementById("cartIcon");

let cartPopup =
document.getElementById("cartPopup");

let closeCart =
document.getElementById("closeCart");

let placeOrderBtn =
document.getElementById("placeOrder");


// START PRICE

let totalPrice = 0;


// OPEN CART

cartIcon.addEventListener("click", function () {

cartPopup.classList.add("active");

});


// CLOSE CART

closeCart.addEventListener("click", function () {

cartPopup.classList.remove("active");

});


// ADD TO CART

cartButtons.forEach(function (button) {

button.addEventListener("click", function () {

// Item name
let itemName =
button.parentElement
.querySelector("h3").textContent;

// Price
let itemPrice =
parseInt(button.getAttribute("data-price"));

// Add price
totalPrice += itemPrice;

// Update price
totalPriceDisplay.textContent =
totalPrice;

// Create item
let li =
document.createElement("li");

li.textContent =
itemName + " - ₹" + itemPrice;

// Add to cart
cartItems.appendChild(li);

// Update totals
totalItems.textContent =
cartItems.children.length;

cartCount.textContent =
cartItems.children.length;

});

});
// ORDER POPUP ELEMENTS

let orderPopup =
document.getElementById("orderPopup");

let closeOrderPopup =
document.getElementById("closeOrderPopup");


// PLACE ORDER

placeOrderBtn.addEventListener("click", function(){

if(totalPrice === 0){

alert("Cart is empty!");
return;

}

// Close cart
cartPopup.classList.remove("active");

// Show success popup
orderPopup.classList.add("active");

// Clear cart
cartItems.innerHTML = "";

totalItems.textContent = 0;

cartCount.textContent = 0;

totalPrice = 0;

totalPriceDisplay.textContent = 0;

});


// CLOSE SUCCESS POPUP

closeOrderPopup.addEventListener("click", function(){

orderPopup.classList.remove("active");

});
// HAMBURGER MENU

let hamburger =
document.getElementById("hamburger");

let navMenu =
document.getElementById("navMenu");

/* TOGGLE MENU + HAMBURGER ANIMATION */

hamburger.addEventListener("click", () => {

navMenu.classList.toggle("active");

hamburger.classList.toggle("active");

});
/* CLOSE MENU WHEN LINK CLICKED */

const navLinks = document.querySelectorAll("#navMenu li a");

navLinks.forEach(link => {

link.addEventListener("click", () => {

navMenu.classList.remove("active");

});

});
/* CLOSE MENU WHEN CLICK OUTSIDE */

document.addEventListener("click", function(event) {

if (

!hamburger.contains(event.target) &&

!navMenu.contains(event.target)

) {

navMenu.classList.remove("active");

}

});
/* CLOSE BUTTON */

const closeBtn = document.querySelector(".close-btn");

closeBtn.addEventListener("click", () => {

navMenu.classList.remove("active");

});
// MENU FILTER SYSTEM

let filterButtons =
document.querySelectorAll(".filter-btn");

let foodCards =
document.querySelectorAll(".food-card");

filterButtons.forEach(button => {

button.addEventListener("click", () => {

let filter =
button.getAttribute("data-filter");


// Active button highlight

filterButtons.forEach(btn =>
btn.classList.remove("active"));

button.classList.add("active");


// Show / Hide items

foodCards.forEach(card => {

let category =
card.getAttribute("data-category");

if (filter === "all" ||
category === filter) {

card.style.display = "block";

}
else {

card.style.display = "none";

}

});

});

});
// MENU SEARCH SYSTEM


let searchInput =
document.getElementById("menu-search-input");

let menuItems =
document.querySelectorAll(".food-card");


searchInput.addEventListener("keyup", () => {

let searchValue =
searchInput.value.toLowerCase();

menuItems.forEach(item => {

let itemText =
item.textContent.toLowerCase();

if (itemText.includes(searchValue)) {

item.style.display = "block";

}
else {

item.style.display = "none";

}

});

});
// SEARCH BUTTON CLICK

searchBtn.addEventListener("click", () => {

let searchValue =
searchInput.value.toLowerCase();

let firstMatch = null;

menuItems.forEach(item => {

let itemText =
item.querySelector("h3")
.textContent
.toLowerCase();

if (itemText.includes(searchValue)) {

item.style.display = "block";

if (!firstMatch) {

firstMatch = item;

}

}
else {

item.style.display = "none";

}

});

// Scroll to first match

if (firstMatch) {

firstMatch.scrollIntoView({
behavior: "smooth",
block: "center"
});

}

});
// ENTER KEY SEARCH

searchInput.addEventListener("keypress", function(e){

if(e.key === "Enter"){

searchBtn.click();

}

});
