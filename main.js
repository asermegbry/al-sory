/*==================================================
            BEST SELLERS
                PART 2.3
        Favorite + Cart System
==================================================*/


// ==========================
// Favorite Buttons
// ==========================

const favoriteButtons = document.querySelectorAll(".favorite-btn");


favoriteButtons.forEach(button => {


    button.addEventListener("click", () => {


        const icon = button.querySelector("i");


        icon.classList.toggle("fa-regular");

        icon.classList.toggle("fa-solid");


        button.classList.toggle("liked");


    });


});



// ==========================
// Cart Counter
// ==========================


let cartCount = 0;


const cartNumber = document.querySelector(".cart span");


const cartButtons = document.querySelectorAll(".add-cart");



cartButtons.forEach(button => {


    button.addEventListener("click", () => {


        cartCount++;


        if(cartNumber){

            cartNumber.textContent = cartCount;

        }


        button.classList.add("added");


        setTimeout(() => {

            button.classList.remove("added");

        },500);


    });


});



// ==========================
// Product Add Animation
// ==========================


cartButtons.forEach(button => {


    button.addEventListener("click",()=>{


        button.innerHTML =
        `<i class="fa-solid fa-check"></i>`;


        setTimeout(()=>{


            button.innerHTML =
            `<i class="fa-solid fa-cart-shopping"></i>`;


        },1000);


    });


});
/*==================================================
                CART SYSTEM
                PART 2.4.3
        Open + Add + Remove + Total
==================================================*/


// ==========================
// Cart Elements
// ==========================

const openCart = document.querySelector("#open-cart");

const cartSidebar = document.querySelector(".cart-sidebar");

const cartOverlay = document.querySelector(".cart-overlay");

const closeCart = document.querySelector(".close-cart");

const cartItemsContainer = document.querySelector(".cart-items");

const cartTotal = document.querySelector(".cart-total strong");



// ==========================
// Cart Data
// ==========================

let cart = [];



// ==========================
// Open Cart
// ==========================

openCart.addEventListener("click",()=>{


    cartSidebar.classList.add("active");

    cartOverlay.classList.add("active");


});



// ==========================
// Close Cart
// ==========================

function hideCart(){

    cartSidebar.classList.remove("active");

    cartOverlay.classList.remove("active");

}



closeCart.addEventListener("click",hideCart);


cartOverlay.addEventListener("click",hideCart);



// ==========================
// Add Products
// ==========================

const addButtons = document.querySelectorAll(".add-cart");



addButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const card = button.closest(".product-card");


        const name =
        card.querySelector("h3").textContent;


        const price =
        card.querySelector(".price").textContent;


        const image =
        card.querySelector("img").src;



        const product = {

            name:name,

            price:parseInt(price),

            image:image

        };



        cart.push(product);



        updateCart();



    });


});



// ==========================
// Update Cart
// ==========================

function updateCart(){


    cartItemsContainer.innerHTML="";


    let total = 0;



    cart.forEach((item,index)=>{


        total += item.price;



        cartItemsContainer.innerHTML += `

        <div class="cart-item">


            <img src="${item.image}">


            <div class="cart-item-info">


                <h4>
                    ${item.name}
                </h4>


                <span>
                    ${item.price} جنيه
                </span>


            </div>


            <button 
            class="remove-item"
            onclick="removeItem(${index})">


                <i class="fa-solid fa-trash"></i>


            </button>


        </div>

        `;


    });



    cartTotal.textContent =
    total + " جنيه";


}



// ==========================
// Remove Item
// ==========================

function removeItem(index){


    cart.splice(index,1);


    updateCart();


}
/*==================================================
                MENU FILTER SYSTEM
                PART 3.2
        Categories Filtering + Animation
==================================================*/


// ==========================
// Menu Elements
// ==========================

const menuTabs = document.querySelectorAll(".menu-tab");

const menuCards = document.querySelectorAll(".menu-card");



// ==========================
// Filter Function
// ==========================

menuTabs.forEach(tab => {


    tab.addEventListener("click",()=>{


        // Remove Active

        menuTabs.forEach(btn=>{

            btn.classList.remove("active");

        });



        // Add Active

        tab.classList.add("active");



        const category = tab.dataset.category;



        menuCards.forEach(card=>{


            const cardCategory =
            card.dataset.category;



            if(category === "all" || category === cardCategory){


                card.style.display="block";


                setTimeout(()=>{

                    card.style.opacity="1";

                    card.style.transform="translateY(0)";

                },50);



            }

            else{


                card.style.opacity="0";

                card.style.transform="translateY(30px)";


                setTimeout(()=>{

                    card.style.display="none";

                },300);


            }



        });



    });



});