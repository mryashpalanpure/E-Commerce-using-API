document.addEventListener("DOMContentLoaded", () => {
    const orderData = JSON.parse(localStorage.getItem("lastOrder"));

    if (!orderData) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("user-name").innerText = orderData.customer.name;
    document.getElementById("user-email").innerText = orderData.customer.email;
    document.getElementById("user-phone").innerText = orderData.customer.phone;
    document.getElementById("user-address").innerText = orderData.customer.address;

    const itemsContainer = document.getElementById("order-items");
    let total = 0;

    orderData.items.forEach(item => {
        total += item.price * item.quantity;
        itemsContainer.innerHTML += `
            <p style="display:flex; justify-content:space-between;">
                <span>${item.title} (${item.quantity})</span>
                <span>₹${item.price * item.quantity}</span>
            </p>
        `;
    });

    document.getElementById("final-total").innerText = "Total Amount: ₹" + total;
});