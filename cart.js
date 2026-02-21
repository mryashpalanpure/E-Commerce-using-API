document.addEventListener("DOMContentLoaded", loadCart);

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-container");
  const totalElement = document.getElementById("total-price");

  if (cart.length === 0) {
    container.innerHTML = "<h3>Your cart is empty 🛒</h3>";
    totalElement.innerText = "Total: ₹0";
    return;
  }

  let total = 0;
  let cartHTML = "";

  cart.forEach((item) => {
    let itemTotal = item.price * item.quantity;
    total += itemTotal;

    cartHTML += `
      <div class="cart-item" id="item-container-${item.id}">
        <img src="${item.thumbnail}" width="100">
        <div>
          <h3>${item.title}</h3>
          <p>Price: ₹${item.price}</p>
          <div class="quantity-box">
            <button onclick="updateQuantity(${item.id}, -1)">-</button>
            <span id="qty-${item.id}">${item.quantity}</span>
            <button onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
          <p>Subtotal: ₹<span id="subtotal-${item.id}">${itemTotal}</span></p>
          
          <button class="remove-btn" onclick="removeItem(${item.id})">
            Remove Item
          </button>
        </div>
      </div>
      <hr id="hr-${item.id}">
    `;
  });

  container.innerHTML = cartHTML;
  totalElement.innerText = "Total: ₹" + total;
}

function updateQuantity(productId, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
  const productIndex = cart.findIndex((item) => item.id === Number(productId));

  if (productIndex !== -1) {
    cart[productIndex].quantity = (Number(cart[productIndex].quantity) || 1) + change;

    if (cart[productIndex].quantity < 1) {
      removeItem(productId); 
      return;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart(); 
  }
}

function checkout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty , please add some products");
        return;
    }

    let total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const confirmPurchase = confirm(`Your total amount is ₹${total} . Do you want to place your order?`);

    if (confirmPurchase) {
      window.location.href = "checkout.html";
    }
}

function removeItem(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== Number(productId));
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function clearCart() {
    localStorage.removeItem("cart");
    loadCart();
}