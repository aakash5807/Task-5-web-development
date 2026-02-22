let products = [
  { name: "iPhone 14", price: 70000, category: "mobile" },
  { name: "Samsung Galaxy", price: 50000, category: "mobile" },
  { name: "Dell Laptop", price: 60000, category: "laptop" },
  { name: "MacBook", price: 90000, category: "laptop" },
  { name: "Headphones", price: 3000, category: "accessory" },
  { name: "Smart Watch", price: 8000, category: "accessory" }
];

let cart = 0;
let filteredProducts = [...products];

function displayProducts(list) {
  let output = "";
  list.forEach(product => {
    output += `
      <div class="card">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <p>Category: ${product.category}</p>
        <button onclick="addToCart()">Add to Cart</button>
      </div>
    `;
  });
  document.getElementById("products").innerHTML = output;
}

function addToCart() {
  cart++;
  document.getElementById("cartCount").innerText = cart;
}

function sortProducts(type) {
  if (type === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (type === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }
  displayProducts(filteredProducts);
}

function filterCategory(category) {
  if (category === "all") {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(p => p.category === category);
  }
  displayProducts(filteredProducts);
}

function searchProduct() {
  let value = document.getElementById("search").value.toLowerCase();
  let searched = filteredProducts.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(searched);
}

displayProducts(products);