/* ==========================================
   FRESHBASKET SCRIPT.JS - PART 2
========================================== */

/* ==========================
   DISPLAY CART
========================== */

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <h2 style="text-align:center;padding:40px;">
                Your Cart is Empty
            </h2>
        `;

        totalPrice();
        return;
    }

    cart.forEach(item => {

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-details">

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

            </div>

            <div class="quantity">

                <button onclick="decreaseQuantity(${item.id})">-</button>

                <span>${item.quantity}</span>

                <button onclick="increaseQuantity(${item.id})">+</button>

            </div>

            <button class="remove-btn"
            onclick="removeProduct(${item.id})">

                Remove

            </button>

        </div>

        `;

    });

    totalPrice();

}

/* ==========================
   REMOVE PRODUCT
========================== */

function removeProduct(id){

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    displayCart();

}

/* ==========================
   INCREASE QUANTITY
========================== */

function increaseQuantity(id){

    cart.forEach(item=>{

        if(item.id===id){

            item.quantity++;

        }

    });

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCartCount();

    displayCart();

}

/* ==========================
   DECREASE QUANTITY
========================== */

function decreaseQuantity(id){

    cart.forEach(item=>{

        if(item.id===id){

            if(item.quantity>1){

                item.quantity--;

            }

        }

    });

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCartCount();

    displayCart();

}

/* ==========================
   TOTAL PRICE
========================== */

function totalPrice(){

    let total = 0;

    cart.forEach(item=>{

        total += item.price * item.quantity;

    });

    let totalBox = document.getElementById("totalPrice");

    if(totalBox){

        totalBox.innerHTML = "₹" + total;

    }

}

/* ==========================
   BUY NOW
========================== */

function buyNow(){

    if(cart.length===0){

        alert("Your Cart is Empty!");

        return;

    }

    alert("Order Placed Successfully!");

    cart = [];

    localStorage.removeItem("cart");

    updateCartCount();

    displayCart();

}

/* ==========================
   LOAD CART PAGE
========================== */

window.addEventListener("load",function(){

    updateCartCount();

    displayCart();

});