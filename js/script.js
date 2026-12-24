
// CUTIE CUPCAKES BUILDER

const cupcakePrice = 1.00;

let selectedCake = "vanilla";
let selectedIcing = "vanilla";
let selectedTopping = "sprinkles";

// Change cake flavour
function changeCake(flavour) {
    selectedCake = flavour;

    document.getElementById("cake-layer").src =
        `images/cake-${flavour}.png`;

    document.getElementById("cake-layer").alt =
        `${flavour} cupcake base`;
}

// Change icing flavour
function changeIcing(flavour) {
    selectedIcing = flavour;

    const icingLayer = document.getElementById("icing-layer");

    icingLayer.src = `images/icing-${flavour}.png`;
    icingLayer.alt = `${flavour} icing`;
    icingLayer.style.display = "block";
}

// Change topping
function changeTopping(topping) {
    selectedTopping = topping;

    const toppingLayer = document.getElementById("topping-layer");

    toppingLayer.src = `images/topping-${topping}.png`;
    toppingLayer.alt = `${topping} topping`;
    toppingLayer.style.display = "block";
}

// Retrieve saved cart
function getCart() {
    return JSON.parse(localStorage.getItem("cupcakeCart")) || [];
}

// Add cupcake to cart
function addToCart() {
    const quantity = parseInt(
        document.getElementById("cupcake-quantity").value
    );

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        alert("Please enter a quantity between 1 and 99.");
        return;
    }

    const cart = getCart();

    const existingItem = cart.find(item =>
        item.cake === selectedCake &&
        item.icing === selectedIcing &&
        item.topping === selectedTopping
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            cake: selectedCake,
            icing: selectedIcing,
            topping: selectedTopping,
            quantity: quantity
        });
    }

    localStorage.setItem("cupcakeCart", JSON.stringify(cart));

    displayCart();

    alert("Your cupcakes have been added to the cart!");
}

// Display shopping cart
function displayCart() {
    const cart = getCart();

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const checkoutButton = document.getElementById("checkout-button");

    let totalQuantity = 0;
    let totalPrice = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        const itemTotal = item.quantity * cupcakePrice;

        totalQuantity += item.quantity;
        totalPrice += itemTotal;

        const itemDescription = document.createElement("p");

        itemDescription.textContent =
            `${item.quantity} x ${item.cake} cake, ` +
            `${item.icing} icing, ${item.topping} topping ` +
            `= $${itemTotal.toFixed(2)}`;

        cartItems.appendChild(itemDescription);
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = totalPrice.toFixed(2);

    checkoutButton.disabled = totalQuantity === 0;
}

// Go to checkout page
function goToCheckout() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}

// Load cart when page opens
document.addEventListener("DOMContentLoaded", displayCart);

// CLEAR CART AND RESET CUPCAKE BUILDER
function clearCart() {

    // Empty the shopping cart
    localStorage.removeItem("cupcakeCart");

    // Reset selections
    selectedCake = "vanilla";
    selectedIcing = "vanilla";
    selectedTopping = "sprinkles";

    // Reset cupcake preview to bare vanilla cake
    document.getElementById("cake-layer").src = "images/cake-vanilla.png";
    document.getElementById("icing-layer").style.display = "none";
    document.getElementById("topping-layer").style.display = "none";

    // Reset quantity
    document.getElementById("cupcake-quantity").value = 1;

    // Update shopping cart display
    displayCart();

    alert("Your cart is empty and your cupcake builder has been reset!");
}


// CHECKOUT PAGE FUNCTIONALITY

function displayCheckout() {
    const checkoutItems = document.getElementById("checkout-items");

    if (!checkoutItems) return;

    const cart = getCart();
    const checkoutTotal = document.getElementById("checkout-total");

    checkoutItems.innerHTML = "";

    let totalQuantity = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        const itemTotal = item.quantity * cupcakePrice;

        totalQuantity += item.quantity;
        totalPrice += itemTotal;

        const itemDescription = document.createElement("p");

        itemDescription.textContent =
            `${item.quantity} x ${item.cake} cake, ` +
            `${item.icing} icing, ${item.topping} topping ` +
            `= $${itemTotal.toFixed(2)}`;

        checkoutItems.appendChild(itemDescription);
    });

    checkoutTotal.textContent = totalPrice.toFixed(2);

    if (cart.length === 0) {
        checkoutItems.textContent = "Your cart is empty.";
    }
}

// Show or hide delivery address
function setupFulfilment() {
    const fulfilment = document.getElementById("fulfilment");
    const deliveryAddress = document.getElementById("delivery-address");
    const addressInput = document.getElementById("customer-address");

    if (!fulfilment) return;

    fulfilment.addEventListener("change", function () {
        const isDelivery = this.value === "Delivery";

        deliveryAddress.style.display = isDelivery ? "block" : "none";
        addressInput.required = isDelivery;
    });
}

// Place order
function placeOrder(event) {
    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const email = document.getElementById("customer-email").value;
    const phone = document.getElementById("customer-phone").value;
    const fulfilment = document.getElementById("fulfilment").value;

    const address = document.getElementById("customer-address").value;

    if (fulfilment === "Delivery" && !address.trim()) {
        alert("Please enter your delivery address.");
        return;
    }

    const orderNumber = "CC" + Date.now().toString().slice(-6);

    document.getElementById("order-number").textContent = orderNumber;

    document.getElementById("checkout-order-summary").style.display = "none";
    document.querySelector(".checkout-form").style.display = "none";
    document.getElementById("order-confirmation").style.display = "block";

    localStorage.removeItem("cupcakeCart");
}

// Connect checkout page
document.addEventListener("DOMContentLoaded", function () {

    displayCheckout();
    setupFulfilment();

    const customerForm = document.getElementById("customer-form");

    if (customerForm) {
        customerForm.addEventListener("submit", placeOrder);
    }

});

