let allProducts = [];

function loadProducts() {
  fetch("https://dummyjson.com/products?limit=15")
    .then((res) => res.json())
    .then((data) => {
      allProducts = data.products;
      displayProducts(allProducts);
    })
    .catch((error) => console.log(error));
}

function displayProducts(products) {
  const container = document.getElementById("product-display");
  container.innerHTML = "";

  products.forEach((product) => {

    const productHTML = `
      <div class="product-card">
        <img src="${product.thumbnail}" width="150">
        <h3>${product.title}</h3>
        <p>Price: ₹${product.price}</p>
        <p>Category: ${product.category}</p>
        <button onclick="addToCart(${product.id})">Add To Cart</button>
        <hr>
      </div>
    `;

    container.innerHTML += productHTML;
  });
}

function addToCart(productId) {

  const product = allProducts.find(p => p.id === productId);

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingProduct = cart.find(item => item.id === productId);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  window.location.href = "cart.html";
}


document.addEventListener("DOMContentLoaded", loadProducts);

const logoutBtn = document.querySelector('#logout');

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    window.location.href = "login.html";
  });
}