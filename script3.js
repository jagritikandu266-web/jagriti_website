/* ==========================================
   FRESHBASKET SCRIPT.JS - PART 3
========================================== */

/* ==========================
   WISHLIST
========================== */

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function addToWishlist(id){

    let product = products.find(item => item.id === id);

    if(!product){
        alert("Product Not Found");
        return;
    }

    let exists = wishlist.find(item => item.id === id);

    if(exists){
        alert("Already Added To Wishlist");
        return;
    }

    wishlist.push(product);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert(product.name + " Added To Wishlist");

}

/* ==========================
   LOGIN
========================== */

function login(){

    let email = document.getElementById("email").value.trim();

    let password = document.getElementById("password").value.trim();

    if(email==="" || password===""){

        alert("Please Enter Email and Password");

        return;

    }

    alert("Login Successful");

    window.location.href="index.html";

}

/* ==========================
   REGISTER
========================== */

function register(){

    let name=document.getElementById("name").value.trim();

    let email=document.getElementById("email").value.trim();

    let password=document.getElementById("password").value.trim();

    if(name==="" || email==="" || password===""){

        alert("Please Fill All Details");

        return;

    }

    alert("Registration Successful");

    window.location.href="login.html";

}

/* ==========================
   SELLER PRODUCTS
========================== */

let sellerProducts = JSON.parse(localStorage.getItem("sellerProducts")) || [];

function addSellerProduct(){

    let name=document.getElementById("productName").value.trim();

    let price=document.getElementById("productPrice").value.trim();

    let image=document.getElementById("productImage").value.trim();

    if(name==="" || price===""){

        alert("Please Fill Product Details");

        return;

    }

    sellerProducts.push({

        name:name,

        price:price,

        image:image

    });

    localStorage.setItem("sellerProducts",JSON.stringify(sellerProducts));

    showSellerProducts();

    alert("Product Added Successfully");

}

/* ==========================
   SHOW SELLER PRODUCTS
========================== */

function showSellerProducts(){

    let table=document.getElementById("sellerTable");

    if(!table) return;

    table.innerHTML="";

    sellerProducts.forEach((item,index)=>{

        table.innerHTML += `

<tr>

<td>${index+1}</td>

<td>${item.name}</td>

<td>₹${item.price}</td>

<td>

<button onclick="deleteSellerProduct(${index})">

Delete

</button>

</td>

</tr>

`;

    });

}

/* ==========================
   DELETE SELLER PRODUCT
========================== */

function deleteSellerProduct(index){

    sellerProducts.splice(index,1);

    localStorage.setItem("sellerProducts",JSON.stringify(sellerProducts));

    showSellerProducts();

}

/* ==========================
   CHECKOUT
========================== */

function checkout(){

    if(cart.length===0){

        alert("Cart Is Empty");

        return;

    }

    window.location.href="cart.html";

}

/* ==========================
   PAYMENT
========================== */

function payment(){

    alert("Payment Successful");

    cart=[];

    localStorage.removeItem("cart");

    updateCartCount();

    window.location.href="index.html";

}

/* ==========================
   LOGOUT
========================== */

function logout(){

    alert("Logged Out Successfully");

    window.location.href="login.html";

}

/* ==========================
   DARK MODE
========================== */

function darkMode(){

    document.body.classList.toggle("dark-mode");

}

/* ==========================
   FOOTER YEAR
========================== */

let year=document.getElementById("year");

if(year){

    year.innerHTML=new Date().getFullYear();

}

/* ==========================
   LOAD SELLER PAGE
========================== */

window.addEventListener("load",function(){

    showSellerProducts();

});