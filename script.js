/* ==========================================
   FRESHBASKET SCRIPT.JS - PART 1
========================================== */

// Product List

const products = [

{
    id:1,
    name:"Fresh Apples",
    price:180,
    image:"images/apple.jpg"
},

{
    id:2,
    name:"Fresh Tomatoes",
    price:40,
    image:"images/tomato.jpg"
},

{
    id:3,
    name:"Fresh Milk",
    price:35,
    image:"images/milk.jpg"
},

{
    id:4,
    name:"Brown Bread",
    price:45,
    image:"images/bread.jpg"
},

{
    id:5,
    name:"Fresh Bananas",
    price:60,
    image:"images/banana.jpg"
},

{
    id:6,
    name:"Fresh Oranges",
    price:120,
    image:"images/orange.jpg"
},

{
    id:7,
    name:"Basmati Rice",
    price:499,
    image:"images/rice.jpg"
},

{
    id:8,
    name:"Sunflower Oil",
    price:165,
    image:"images/oil.jpg"
}

];

/* ==========================
   CART
========================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ==========================
   UPDATE CART COUNT
========================== */

function updateCartCount(){

let count = 0;

cart.forEach(item=>{

count += item.quantity;

});

let cartCount=document.getElementById("cart-count");

if(cartCount){

cartCount.innerHTML="Cart ("+count+")";

}

}

/* ==========================
   ADD TO CART
========================== */

function addToCart(id){

let product=products.find(product=>product.id===id);

if(!product){

alert("Product Not Found");

return;

}

let existing=cart.find(item=>item.id===id);

if(existing){

existing.quantity++;

}
else{

cart.push({

id:product.id,

name:product.name,

price:product.price,

image:product.image,

quantity:1

});

}

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

alert(product.name+" Added To Cart");

}

/* ==========================
   SEARCH PRODUCTS
========================== */

const searchBox=document.getElementById("search");

if(searchBox){

searchBox.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let cards=document.querySelectorAll(".product-card");

cards.forEach(card=>{

let productName=card.querySelector("h3").innerText.toLowerCase();

if(productName.includes(value)){

card.style.display="block";

}
else{

card.style.display="none";

}

});

});

}

/* ==========================
   PAGE LOAD
========================== */

window.onload=function(){

updateCartCount();

};