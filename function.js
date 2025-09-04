function selectCar(name, model, price, image) {
  document.getElementById("selectedCarDetails").innerHTML = `
    <img src="${image}" alt="${name}" style="width:200px; border-radius:10px;">
    <h3>${name}</h3>
    <p>Model: ${model}</p>
    <p>Price: ${price}</p>
  `;
  document.getElementById("buyBtn").disabled = false;
}

function buyCar() {
  alert("🎉 Thank you for buying your car! Our team will contact you soon.");
}
// ...existing code...
let wishlist = [];
let recentlyViewed = [];

function selectCar(name, model, price, image) {
  document.getElementById("selectedCarDetails").innerHTML = `
    <img src="${image}" alt="${name}" style="width:200px; border-radius:10px;">
    <h3>${name}</h3>
    <p>Model: ${model}</p>
    <p>Price: ${price}</p>
    <button onclick="addToWishlist('${name}', '${model}', '${price}', '${image}')">Add to Wishlist</button>
  `;
  document.getElementById("buyBtn").disabled = false;
  addToRecentlyViewed(name, model, price, image);
  renderRecentlyViewed();
}

function buyCar() {
  if (confirm("Are you sure you want to buy this car?")) {
    alert("🎉 Thank you for buying your car! Our team will contact you soon.");
  }
}

function addToWishlist(name, model, price, image) {
  wishlist.push({ name, model, price, image });
  renderWishlist();
  alert(`${name} has been added to your wishlist!`);
}

function renderWishlist() {
  const wishlistDiv = document.getElementById("wishlist");
  if (!wishlistDiv) return;
  wishlistDiv.innerHTML = "<h4>Your Wishlist:</h4>" + wishlist.map(car =>
    `<div style="margin-bottom:10px;">
      <img src="${car.image}" alt="${car.name}" style="width:80px; border-radius:5px;">
      <span>${car.name} (${car.model}) - ${car.price}</span>
    </div>`
  ).join("");
}

function addToRecentlyViewed(name, model, price, image) {
  recentlyViewed = recentlyViewed.filter(car => car.name !== name); // Remove duplicates
  recentlyViewed.unshift({ name, model, price, image });
  if (recentlyViewed.length > 5) recentlyViewed.pop(); // Keep only last 5
}

function renderRecentlyViewed() {
  const recentDiv = document.getElementById("recentlyViewed");
  if (!recentDiv) return;
  recentDiv.innerHTML = "<h4>Recently Viewed:</h4>" + recentlyViewed.map(car =>
    `<div style="margin-bottom:10px;">
      <img src="${car.image}" alt="${car.name}" style="width:60px; border-radius:5px;">
      <span>${car.name} (${car.model})</span>
    </div>`
  ).join("");
}
// ...existing code...