// =========================
// ChexAnd Script.js v2
// =========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCart();

function buy(name, price){

    cart.push({
        name,
        price
    });

    saveCart();

    showMessage("✅ " + name + " добавлен в корзину");

}

function saveCart(){

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCart();

}

function updateCart(){

    const count=document.getElementById("cartCount");

    if(count){

        count.textContent=cart.length;

    }

    const items=document.getElementById("cartItems");

    const total=document.getElementById("cartTotal");

    if(!items || !total) return;

    if(cart.length===0){

        items.innerHTML=`
            <p class="empty-cart">
                Корзина пока пуста
            </p>
        `;

        total.textContent="$0";

        return;

    }

    let html="";
    let sum=0;

    cart.forEach((item,index)=>{

        sum+=item.price;

        html+=`
        <div class="cart-item">

            <div>

                <h4>${item.name}</h4>

                <p>$${item.price}</p>

            </div>

            <button
            onclick="removeItem(${index})">

            🗑️

            </button>

        </div>
        `;

    });

    items.innerHTML=html;

    total.textContent="$"+sum;

}

function removeItem(index){

    cart.splice(index,1);

    saveCart();

}

function clearCart(){

    cart=[];

    saveCart();

}

function openCart(){

    document
    .getElementById("cartSidebar")
    .classList.add("active");

    document
    .getElementById("overlay")
    .classList.add("active");

}

function closeCart(){

    document
    .getElementById("cartSidebar")
    .classList.remove("active");

    document
    .getElementById("overlay")
    .classList.remove("active");

}

function searchProducts(){

    const value=document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    document
    .querySelectorAll(".product-card")
    .forEach(card=>{

        const title=card
        .querySelector("h3")
        .textContent
        .toLowerCase();

        card.style.display=
        title.includes(value)
        ? "block"
        : "none";

    });

}

function showMessage(text){

    const msg=document.createElement("div");

    msg.innerText=text;

    msg.style.position="fixed";
    msg.style.bottom="25px";
    msg.style.right="25px";
    msg.style.background="#0d6efd";
    msg.style.color="#fff";
    msg.style.padding="15px 25px";
    msg.style.borderRadius="12px";
    msg.style.fontWeight="600";
    msg.style.boxShadow="0 10px 25px rgba(0,0,0,.2)";
    msg.style.zIndex="9999";

    document.body.appendChild(msg);

    setTimeout(()=>{

        msg.remove();

    },2500);

}