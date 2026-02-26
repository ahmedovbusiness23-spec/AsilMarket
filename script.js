let cartCount = 0;
let totalPrice = 0;

let cartDisplay = document.getElementById("cart-count");
let totalDisplay = document.getElementById("total-price");

let buttons = document.querySelectorAll("button");
buttons.forEach(button => {
    // Qo‘shish tugmasi
    if(!button.classList.contains("remove")) {
        button.addEventListener("click", () => {
            let price = parseInt(button.getAttribute("data-price"));
            cartCount++;
            totalPrice += price;
            cartDisplay.textContent = cartCount;
            totalDisplay.textContent = totalPrice;
        });
    }

    // O‘chirish tugmasi
    if(button.classList.contains("remove")) {
        button.addEventListener("click", () => {
            let price = parseInt(button.getAttribute("data-price"));
            if(cartCount > 0) cartCount--;
            if(totalPrice >= price) totalPrice -= price;
            cartDisplay.textContent = cartCount;
            totalDisplay.textContent = totalPrice;
        });
    }
});