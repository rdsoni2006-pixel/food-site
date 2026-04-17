   document.addEventListener("DOMContentLoaded", () => {

   
   const supabaseUrl = "https://uiqxjfilgofsdbllelvt.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpcXhqZmlsZ29mc2RibGxlbHZ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwOTA4OTAsImV4cCI6MjA5MTY2Njg5MH0.4mGR01gJxBzZJc3gVHzjJuWr8dK7-idebdf6uHNipMg";

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
  // ==============================
// SCROLL TO MENU
// ==============================
document.getElementById("orderBtn").addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({
    behavior: "smooth"
  });
});

// ==============================
// SELECT ELEMENTS
// ==============================
const cartButtons = document.querySelectorAll(".add-cart");
const cartItems = document.getElementById("cart-items");
const totalItems = document.getElementById("total-items");
const totalPriceDisplay = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");
const cartIcon = document.getElementById("cartIcon");
const cartPopup = document.getElementById("cartPopup");
const closeCart = document.getElementById("closeCart");
const placeOrderBtn = document.getElementById("placeOrder");
const orderPopup = document.getElementById("orderPopup");
const closeOrderPopup = document.getElementById("closeOrderPopup");

// ==============================
// DATA STORAGE
// ==============================
let totalPrice = 0;
let items = [];

// ==============================
// OPEN/CLOSE CART
// ==============================
cartIcon.addEventListener("click", () => {
  cartPopup.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cartPopup.classList.remove("active");
});

// ==============================
// ADD TO CART
// ==============================
cartButtons.forEach(button => {
  button.addEventListener("click", () => {
    const itemName = button.parentElement.querySelector("h3").textContent;
    const itemPrice = parseInt(button.getAttribute("data-price"));
    if (isNaN(itemPrice)) return;

    // STORE ITEM
    items.push({ name: itemName, price: itemPrice });

    // UPDATE PRICE
    totalPrice += itemPrice;
    totalPriceDisplay.textContent = totalPrice;

    // ADD TO UI
    const li = document.createElement("li");
    li.innerHTML = `<span>${itemName}</span><span>₹${itemPrice}</span>`;
    cartItems.appendChild(li);

    // UPDATE COUNTS
    totalItems.textContent = items.length;
      cartCount.textContent = items.length;
  });
}); 
let isPlacingOrder = false;

placeOrderBtn.addEventListener("click", async () => {

  if (isPlacingOrder) return; // 🚫 stop multiple clicks
  isPlacingOrder = true;

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !phone || !address) {
    alert("Please fill customer details");
    isPlacingOrder = false;
    return;
  }

  if (items.length === 0) {
    alert("Cart is empty");
    isPlacingOrder = false;
    return;
  }

  const { error } = await supabase.from("order").insert([
    {
      name,
      phone,
      address,
      item: items,
      total_price: totalPrice,
      status: "pending"
    }
  ]);

  if (error) {
    console.log(error);
    alert("Error placing order");
    isPlacingOrder = false;
    return;
  }

  // SUCCESS
  cartPopup.classList.remove("active");
  orderPopup.classList.add("active");

  // RESET
  cartItems.innerHTML = "";
  totalItems.textContent = 0;
  cartCount.textContent = 0;
  totalPrice = 0;
  totalPriceDisplay.textContent = 0;
  items = [];

  isPlacingOrder = false;
});
closeOrderPopup.addEventListener("click", () => {
  orderPopup.classList.remove("active");
});



// HAMBURGER MENU
// ==============================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  hamburger.classList.toggle("active");
});

document.querySelectorAll("#navMenu li a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

// ==============================
// FILTER SYSTEM
// ==============================
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter");
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    foodCards.forEach(card => {
      const category = card.getAttribute("data-category");
      card.style.display = filter === "all" || category === filter ? "block" : "none";
    });
  });
});

// ==============================
// SEARCH SYSTEM
// ==============================
const searchInput = document.getElementById("menu-search-input");
const menuItems = document.querySelectorAll(".food-card");
const searchBtn = document.getElementById("searchBtn");

// LIVE SEARCH
searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();
  menuItems.forEach(item => {
    const text = item.querySelector("h3").textContent.toLowerCase();
    item.style.display = text.includes(value) ? "block" : "none";
  });
});

// BUTTON SEARCH
searchBtn.addEventListener("click", () => {
  const value = searchInput.value.toLowerCase();
  let firstMatch = null;

  menuItems.forEach(item => {
    const text = item.querySelector("h3").textContent.toLowerCase();
    if (text.includes(value)) {
      item.style.display = "block";
      if (!firstMatch) firstMatch = item;
    } else {
      item.style.display = "none";
    }
  });

  if (firstMatch) {
    firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

// ENTER SEARCH
searchInput.addEventListener("keypress", e => {
  if (e.key === "Enter") searchBtn.click();
});
});