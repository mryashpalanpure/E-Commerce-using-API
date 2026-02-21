const form = document.getElementById("checkout-form");
displayOrderSummary();

form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const isNameValid = checkName();
    const isEmailValid = checkEmail();
    const isMobileValid = checkMobileNumber();
    const isAddressValid = checkAddress();

    if (isNameValid && isEmailValid && isMobileValid && isAddressValid) {
        
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const customerDetails = {
            name: document.querySelector('#name').value,
            email: document.querySelector('#email').value,
            phone : document.querySelector('#mobile').value,
            address: document.querySelector('#address').value
        };

        const lastOrder = {
            items: cart,
            customer: customerDetails
        };

        localStorage.setItem("lastOrder", JSON.stringify(lastOrder));
        localStorage.removeItem("cart");
        window.location.href = "success.html"; 
    } else {
        console.log("Validation failed, cannot redirect.");
    }
});

function checkName() {
    const name = document.querySelector('#name');
    const para = document.querySelector('#name-para');
    const value = name.value.trim();
    para.textContent = "";

    if (value === "") {
        para.textContent = "Please enter your name";
        para.style.color = 'red';
        return false;
    }
    if (!/^[a-zA-Z ]*$/.test(value)) {
        para.textContent = "Only letters and spaces allowed";
        para.style.color = 'red';
        return false;
    }
    return true;
}

function checkEmail() {
    const email = document.querySelector('#email');
    const para = document.querySelector('#email-para');
    const value = email.value.trim();
    para.textContent = "";

    if (value === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        para.textContent = "Please enter a valid email";
        para.style.color = 'red';
        return false;
    }
    return true;
}

function checkMobileNumber() {
    const mobile = document.querySelector('#mobile');
    const para = document.querySelector('#number-para');
    const value = mobile.value.trim();
    para.textContent = "";

    if (!/^\d{10}$/.test(value)) {
        para.textContent = "Enter a valid 10-digit number";
        para.style.color = 'red';
        return false;
    }
    return true;
}

function checkAddress() {
    const address = document.querySelector('#address');
    const para = document.querySelector('#addr-para');
    const value = address.value.trim();
    para.textContent = "";

    if (value === "") {
        para.textContent = "Address cannot be empty";
        para.style.color = 'red';
        return false;
    }
    return true;
}

function displayOrderSummary() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const container = document.getElementById("summary-items");
    const totalElement = document.getElementById("summary-total");

    if (cart.length === 0) {
        container.innerHTML = "<p>No items found.</p>";
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `<p style="display:flex; justify-content:space-between;">
                    <span>${item.title} (${item.quantity})</span>
                    <span>₹${item.price * item.quantity}</span>
                </p>`;
    }).join("");

    totalElement.innerText = "Total: ₹" + total;
}