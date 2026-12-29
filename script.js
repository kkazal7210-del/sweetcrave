
/* ==========================================
   1. GOOGLE APPS SCRIPT URL
========================================== */

// Paste your deployed Google Apps Script URL here.

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzbN1ik3gtXUTJRHxe-qSUDms3lSLam6Ujf4hb5iy-XMsgMZCrLN6N9kH-M6TpO2plARA/exec";


/* ==========================================
   UPI AND WHATSAPP SETTINGS
========================================== */

const UPI_ID = "7053624683@ybl";
const SHOP_NAME = "SweetCrave";

const upiPayBtn = document.getElementById("upiPayBtn");
const upiQrImage = document.getElementById("upiQrImage");
const upiAppLink = document.getElementById("upiAppLink");

upiPayBtn.addEventListener("click", function () {

    if (cart.length === 0) {
        showToast("Please add products to your cart!");
        return;
    }

    const totalAmount = calculateTotal();

    const upiLink =
        `upi://pay?pa=${encodeURIComponent(UPI_ID)}` +
        `&pn=${encodeURIComponent(SHOP_NAME)}` +
        `&am=${totalAmount.toFixed(2)}` +
        `&cu=INR` +
        `&tn=${encodeURIComponent("SweetCrave Order")}`;

    // Generate QR code for laptop users.
    upiQrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" +
        encodeURIComponent(upiLink);

    upiQrImage.style.display = "block";

    // Mobile users can tap this link to open a UPI app.
    upiAppLink.href = upiLink;
    upiAppLink.style.display = "inline-block";

    showToast("UPI QR Code generated successfully!");

});

// // Apna actual UPI ID yahan enter karein.
// const UPI_ID = "7053624683@ybl";

// // Shop ka naam
// const SHOP_NAME = "SweetCrave";

// // Apna WhatsApp Business number.
// // Country code 91 ke saath, bina + ke.
// const WHATSAPP_NUMBER = "+917053624683";


/* ==========================================
   UPI PAYMENT FUNCTION
========================================== */

const UPIPayBtn = document.getElementById("upiPayBtn");

upiPayBtn.addEventListener("click", function () {

    if (cart.length === 0) {
        showToast("Please add products to your cart!");
        return;
    }

    const totalAmount = calculateTotal();

    const upiLink =
        `upi://pay?pa=${encodeURIComponent(UPI_ID)}` +
        `&pn=${encodeURIComponent(SHOP_NAME)}` +
        `&am=${totalAmount}` +
        `&cu=INR` +
        `&tn=${encodeURIComponent("SweetCrave Order")}`;

    // Open UPI payment app
    window.location.href = upiLink;

});
/* ==========================================
   2. PRODUCT DATA
========================================== */

// All product information is stored in this array.

const products = [

    // SWEETS

    {
        id: 1,
        name: "Gulab Jamun",
        category: "sweets",
        image: "gulab jamun.jpg",
        description: "Soft and delicious traditional sweet.",
        options: [
            { label: "500g", price: 250 },
            { label: "1kg", price: 1000 }
        ]
    },

    {
        id: 2,
        name: "Kaju Katli",
        category: "sweets",
        image: "kaju katli.jpg",
        description: "Rich and delicious cashew sweet.",
        options: [
            { label: "500g", price: 250 },
            { label: "1kg", price: 1000 }
        ]
    },

    {
        id: 3,
        name: "Motichoor Ladoo",
        category: "sweets",
        image: "moti choor laddoo.jpg",
        description: "Traditional sweet made with love.",
        options: [
            { label: "500g", price: 250 },
            { label: "1kg", price: 1000 }
        ]
    },

    {
        id: 4,
        name: "Rasgulla",
        category: "sweets",
        image: "rasgulla.jpg",
        description: "Soft, juicy and mouth-watering sweet.",
        options: [
            { label: "500g", price: 250 },
            { label: "1kg", price: 1000 }
        ]
    },

    {
        id: 5,
        name: "barfi",
        category: "sweets",
        image: "barfi.jpg",
        description: "Life is sweet, just like a piece of barfi - savor every moment.",
        options: [
            { label: "500g", price: 250 },
            { label: "1kg", price: 1000 }
        ]
    },

    {
        id: 6,
        name: "Besan laddoo",
        category: "sweets",
        image: "besan laddoo.jpg",
        description: "Golden bites of Happiness.",
        options: [
            { label: "500g", price: 250 },
            { label: "1kg", price: 1000 }
        ]
    },

    {
        id: 7,
        name: "Jalebi",
        category: "sweets",
        image: "jalebi.jpg",
        description: "Life isn't straight. It's Jalebi.",
        options: [
            { label: "500g", price: 250 },
            { label: "1kg", price: 1000 }
        ]
    },

    {
        id: 8,
        name: "Kalakand",
        category: "sweets",
        image: "kalakand.jpg",
        description: "Soft, sweet, and made to melt hearts.",
        options: [
            { label: "500g", price: 250 },
            { label: "1kg", price: 1000 }
        ]
    },


    // SNACKS

    {
        id: 9,
        name: "Potato Chips",
        category: "snacks",
        image: "chips.jpg",
        description: "Crunchy and crispy potato chips.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },

    {
        id: 10,
        name: "Crispy Crackers",
        category: "snacks",
        image: "crackers.jpg",
        description: "Delicious crispy homemade crackers.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },

    {
        id: 11,
        name: "Crispy Potato",
        category: "snacks",
        image: "crispy potato.jpg",
        description: "Tasty golden crispy potato snacks.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },

    {
        id: 12,
        name: "Dal Vada",
        category: "snacks",
        image: "dal vada.jpg",
        description: "Traditional crunchy dal vada.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },

    {
        id: 13,
        name: "Veg Fritters",
        category: "snacks",
        image: "fritters.jpg",
        description: "Hot and crispy vegetable fritters.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },


    {
        id: 14,
        name: "Masala Puri Chaat",
        category: "snacks",
        image: "masala puri chaat.jpg",
        description: "Hot and crispy vegetable fritters.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },

    {
        id: 15,
        name: "Poha",
        category: "snacks",
        image: "poha.jpg",
        description: "Hot and crispy vegetable fritters.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },


    {
        id: 16,
        name: "Rava Dhokla",
        category: "snacks",
        image: "rava dhokla.jpg",
        description: "Hot and crispy vegetable fritters.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },


    {
        id: 17,
        name: "Samolina Fingers",
        category: "snacks",
        image: "samolina fingres.jpg",
        description: "Hot and crispy vegetable fritters.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },


    {
        id: 18,
        name: "Samosa",
        category: "snacks",
        image: "samosa.jpg",
        description: "Hot and crispy vegetable fritters.",
        options: [
            { label: "1 piece", price: 20 }
        ]
    },
    // COLD DRINKS

    {
        id: 19,
        name: "Appy Fizz",
        category: "drinks",
        image: "appy fizz.jpg",
        description: "Refreshing apple flavoured drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 21,
        name: "Coca Cola",
        category: "drinks",
        image: "coca cola.jpg",
        description: "Enjoy your favourite cola drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 22,
        name: "Mountain Dew",
        category: "drinks",
        image: "dew.jpg",
        description: "A refreshing citrus flavoured drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 23,
        name: "Frooti",
        category: "drinks",
        image: "frooti.jpg",
        description: "Delicious mango flavoured drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 24,
        name: "Limca",
        category: "drinks",
        image: "loimca.jpg",
        description: "Refreshing lemon flavoured drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 25,
        name: "Maaza",
        category: "drinks",
        image: "mazaa.jpg",
        description: "Enjoy the delicious taste of mango.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 26,
        name: "Mirinda",
        category: "drinks",
        image: "mirinda.jpg",
        description: "Refreshing orange flavoured drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 27,
        name: "Pepsi",
        category: "drinks",
        image: "pepsi.jpg",
        description: "Enjoy a chilled cola drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 28,
        name: "Sting",
        category: "drinks",
        image: "sting.jpg",
        description: "A refreshing energy drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    },

    {
        id: 29,
        name: "Thums Up",
        category: "drinks",
        image: "thamps up.jpg",
        description: "Strong and refreshing cola drink.",
        options: [
            { label: "500ml", price: 50 },
            { label: "1 litre", price: 100 }
        ]
    }

];

/* ==========================================
   3. GET HTML ELEMENTS
========================================== */

const sweetsGrid = document.getElementById("sweetsGrid");

const snacksGrid = document.getElementById("snacksGrid");

const drinksGrid = document.getElementById("drinksGrid");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const cartTotal = document.getElementById("cartTotal");

const cartSubtotal = document.getElementById("cartSubtotal");

const formTotal = document.getElementById("formTotal");

const cartPanel = document.getElementById("cartPanel");

const cartOverlay = document.getElementById("cartOverlay");

const openCartBtn = document.getElementById("openCartBtn");

const closeCartBtn = document.getElementById("closeCartBtn");

const checkoutBtn = document.getElementById("checkoutBtn");

const orderForm = document.getElementById("orderForm");

const submitOrderBtn = document.getElementById("submitOrderBtn");

const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toastMessage");

/* ==========================================
   4. DISPLAY PRODUCTS
========================================== */

// Format price in Indian Rupees.

function formatPrice(price) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);

}

// Create product cards.

function displayProducts(category, container) {

    const categoryProducts = products.filter(product => {

        return product.category === category;

    });

    container.innerHTML = categoryProducts.map(product => {

        const productImage = product.image

            ? `<img src="${product.image}"
                   alt="${product.name}"
                   onerror="this.style.display='none';
                   this.nextElementSibling.style.display='grid';">`

            : "";

        const imageFallback = `
            <div class="product-placeholder"
                style="
                    display:${product.image ? "none" : "grid"};
                    width:100%;
                    height:100%;
                    place-items:center;
                    font-size:65px;
                    background:linear-gradient(135deg,#ffe3d0,#fff4e9);
                ">
                ${product.emoji || "🍬"}
            </div>
        `;

        const optionsHTML = product.options.map((option, index) => {

            return `
                <option value="${index}">
                    ${option.label} - ${formatPrice(option.price)}
                </option>
            `;

        }).join("");

        return `

            <div class="product-card">

                <div class="product-image">

                    ${productImage}

                    ${imageFallback}

                </div>

                <div class="product-content">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="product-price">

                        ${formatPrice(product.options[0].price)}

                    </div>

                    <select class="product-options"
                        data-product-id="${product.id}">

                        ${optionsHTML}

                    </select>

                    <button class="add-cart-btn"
                        data-add="${product.id}">

                        <i class="fa-solid fa-cart-plus"></i>

                        Add To Cart

                    </button>

                </div>

            </div>

        `;

    }).join("");

}

// Display all three product categories.

displayProducts("sweets", sweetsGrid);

displayProducts("snacks", snacksGrid);

displayProducts("drinks", drinksGrid);

/* ==========================================
   5. UPDATE PRICE WHEN SIZE CHANGES
========================================== */

document.querySelectorAll(".product-options").forEach(select => {

    select.addEventListener("change", function () {

        const productId = Number(this.dataset.productId);

        const product = products.find(item => {

            return item.id === productId;

        });

        const selectedOption = product.options[this.value];

        const card = this.closest(".product-card");

        const priceElement = card.querySelector(".product-price");

        priceElement.textContent = formatPrice(selectedOption.price);

    });

});

/* ==========================================
   6. SHOPPING CART
========================================== */

// Save cart in localStorage so items remain
// when the browser page is refreshed.

let cart = [];

try {

    cart = JSON.parse(localStorage.getItem("sweetCraveCart")) || [];

    if (!Array.isArray(cart)) {
        cart = [];
    }

} catch (error) {

    cart = [];

}

// Save cart.

function saveCart() {

    localStorage.setItem("sweetCraveCart", JSON.stringify(cart));

}

// Add product to cart.

function addToCart(productId, optionIndex = 0) {

    const product = products.find(item => {

        return item.id === productId;

    });

    if (!product) return;

    const option = product.options[optionIndex];

    // Unique key for product and its selected size.

    const cartKey = `${product.id}-${option.label}`;

    const existingItem = cart.find(item => {

        return item.key === cartKey;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            key: cartKey,

            id: product.id,

            name: product.name,

            category: product.category,

            image: product.image,

            emoji: product.emoji,

            unit: option.label,

            unitPrice: option.price,

            quantity: 1

        });

    }

    saveCart();

    updateCart();

    showToast(product.name + " added to cart!");

}

// Handle Add To Cart buttons.

document.addEventListener("click", function (event) {

    const addButton = event.target.closest("[data-add]");

    if (!addButton) return;

    const productId = Number(addButton.dataset.add);

    const card = addButton.closest(".product-card");

    const select = card.querySelector(".product-options");

    const optionIndex = Number(select.value);

    addToCart(productId, optionIndex);

});

/* ==========================================
   7. UPDATE CART DISPLAY
========================================== */

function updateCart() {

    let total = 0;

    let totalItems = 0;

    // Calculate total price and quantity.

    cart.forEach(item => {

        total += item.unitPrice * item.quantity;

        totalItems += item.quantity;

    });

    // Update cart count.

    cartCount.textContent = totalItems;

    // Update subtotal and total.

    cartSubtotal.textContent = formatPrice(total);

    cartTotal.textContent = formatPrice(total);

    formTotal.textContent = formatPrice(total);

    // Show empty cart message.

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-basket-shopping"></i>

                <h3>Your cart is empty!</h3>

                <p>Add something delicious to your cart.</p>

            </div>

        `;

        saveCart();

        return;

    }

    // Display all cart products.

    cartItems.innerHTML = cart.map(item => {

        const imageHTML = item.image

            ? `<img src="${item.image}" alt="${item.name}"
                 onerror="this.style.display='none';">`

            : `<div style="
                width:70px;
                height:70px;
                min-width:70px;
                border-radius:10px;
                display:grid;
                place-items:center;
                font-size:30px;
                background:#ffe3d0;
              ">${item.emoji || "🍬"}</div>`;

        return `

            <div class="cart-item">

                ${imageHTML}

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>${item.unit} - ${formatPrice(item.unitPrice)}</p>

                    <div class="cart-item-actions">

                        <button data-action="decrease"
                            data-key="${item.key}"
                            aria-label="Decrease quantity">

                            <i class="fa-solid fa-minus"></i>

                        </button>

                        <span>${item.quantity}</span>

                        <button data-action="increase"
                            data-key="${item.key}"
                            aria-label="Increase quantity">

                            <i class="fa-solid fa-plus"></i>

                        </button>

                        <button class="remove-item"
                            data-action="remove"
                            data-key="${item.key}"
                            aria-label="Remove item">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </div>

                <strong>

                    ${formatPrice(item.unitPrice * item.quantity)}

                </strong>

            </div>

        `;

    }).join("");

    saveCart();

}

// Handle increase, decrease and remove buttons.

cartItems.addEventListener("click", function (event) {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;

    const key = button.dataset.key;

    const item = cart.find(product => {

        return product.key === key;

    });

    if (!item) return;

    if (action === "increase") {

        item.quantity++;

    }

    else if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(product => {

                return product.key !== key;

            });

        }

    }

    else if (action === "remove") {

        cart = cart.filter(product => {

            return product.key !== key;

        });

        showToast("Product removed from cart!");

    }

    saveCart();

    updateCart();

});

/* ==========================================
   8. OPEN AND CLOSE CART
========================================== */

function openCart() {

    cartPanel.classList.add("active");

    cartOverlay.classList.add("active");

    document.body.style.overflow = "hidden";

}

function closeCart() {

    cartPanel.classList.remove("active");

    cartOverlay.classList.remove("active");

    document.body.style.overflow = "";

}

openCartBtn.addEventListener("click", openCart);

closeCartBtn.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

// Close cart using Escape key.

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeCart();

    }

});

/* ==========================================
   9. CHECKOUT BUTTON
========================================== */

checkoutBtn.addEventListener("click", function () {

    if (cart.length === 0) {

        showToast("Please add products to your cart!");

        return;

    }

    closeCart();

    document.getElementById("contact").scrollIntoView({

        behavior: "smooth"

    });

    // Focus customer name field.

    setTimeout(() => {

        document.getElementById("customerName").focus({
            preventScroll: true
        });

    }, 600);

});

/* ==========================================
   10. HERO IMAGE SLIDER
========================================== */

const slides = document.querySelectorAll(".slide");

const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

let sliderInterval;

function showSlide(index) {

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    dots.forEach(dot => {

        dot.classList.remove("active");

    });

    slides[index].classList.add("active");

    dots[index].classList.add("active");

    currentSlide = index;

}

// Next slide.

function nextSlide() {

    let nextIndex = (currentSlide + 1) % slides.length;

    showSlide(nextIndex);

}

// Automatic slider every 3 seconds.

function startSlider() {

    clearInterval(sliderInterval);

    sliderInterval = setInterval(nextSlide, 3000);

}

// Click dots to change images.

dots.forEach((dot, index) => {

    dot.addEventListener("click", function () {

        showSlide(index);

        startSlider();

    });

});

showSlide(0);

startSlider();

/* ==========================================
   11. MOBILE NAVIGATION MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

});

// Close mobile menu after clicking a link.

navbar.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        menuBtn.querySelector("i").classList.remove("fa-xmark");

        menuBtn.querySelector("i").classList.add("fa-bars");

    });

});

/* ==========================================
   12. TOAST NOTIFICATION
========================================== */

let toastTimeout;

function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("active");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(function () {

        toast.classList.remove("active");

    }, 2500);

}

/* ==========================================
   13. CALCULATE ORDER TOTAL
========================================== */

function calculateTotal() {

    return cart.reduce((total, item) => {

        return total + (item.unitPrice * item.quantity);

    }, 0);

}


/* ==========================================
   14. PLACE ORDER ON WHATSAPP + GOOGLE SHEETS
========================================== */

orderForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Check cart
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        openCart();
        return;
    }

    // Customer details
    const customerName =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const address =
        document.getElementById("customerAddress").value.trim();

    const message =
        document.getElementById("orderMessage").value.trim();

    const paymentMethod =
        document.getElementById("paymentMethod").value;

    // Validation
    if (!customerName || !phone || !address) {
        showToast("Please fill all required details!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        showToast("Enter valid 10 digit phone number!");
        return;
    }

    // Calculate total
    const total = calculateTotal();

    // Prepare order
    const order = {

        orderId: "SC" + Date.now(),

        orderDate: new Date().toLocaleString("en-IN"),

        customerName: customerName,

        phone: phone,

        address: address,

        message: message,

        paymentMethod: paymentMethod,

        paymentStatus: "Pending verification",

        items: cart.map(item => ({

            name: item.name,

            category: item.category,

            quantity: item.quantity,

            unit: item.unit,

            unitPrice: item.unitPrice,

            lineTotal: item.unitPrice * item.quantity

        })),

        total: total

    };

    // Create WhatsApp message
    let whatsappMessage = `
*NEW ORDER - SWEETCRAVE*

Order ID: ${order.orderId}

*CUSTOMER DETAILS*

Name: ${customerName}
Phone: ${phone}
Address: ${address}

*ORDER DETAILS*
`;

    order.items.forEach((item, index) => {

        whatsappMessage += `
${index + 1}. ${item.name}
Size: ${item.unit}
Quantity: ${item.quantity}
Price: ${formatPrice(item.unitPrice)}
Subtotal: ${formatPrice(item.lineTotal)}
`;

    });

    whatsappMessage += `
------------------------
*TOTAL: ${formatPrice(total)}*

Payment Method: ${paymentMethod}
Payment Status: Pending verification

Special Instructions:
${message || "None"}

Thank you for ordering from SweetCrave!
`;

    // WhatsApp URL
    const whatsappURL =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(whatsappMessage);

    // Open blank tab during the user click
    // to avoid popup blocking after fetch.
    const whatsappWindow = window.open("about:blank", "_blank");

    // Disable submit button
    submitOrderBtn.disabled = true;

    submitOrderBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

    try {

        // Send order to Google Sheets
        try {

            await fetch(GOOGLE_SCRIPT_URL, {

                method: "POST",

                mode: "no-cors",

                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },

                body: JSON.stringify(order)

            });

            console.log("Order request sent to Google Sheets.");

        } catch (sheetError) {

            console.error("Google Sheets error:", sheetError);

        }

        // Open WhatsApp
        if (whatsappWindow) {

            whatsappWindow.location.href = whatsappURL;

        } else {

            window.location.href = whatsappURL;

        }

        showToast("Order message ready on WhatsApp!");

        // Clear cart
        cart = [];

        saveCart();

        updateCart();

        orderForm.reset();

    } finally {

        submitOrderBtn.disabled = false;

        submitOrderBtn.innerHTML = `
            Place My Order
            <i class="fa-solid fa-paper-plane"></i>
        `;

    }

});

/* ==========================================
   15. INITIAL PAGE SETUP
========================================== */

// Show saved cart when website opens.

updateCart();

console.log("SweetCrave website is ready!");

console.log("Products loaded:", products.length);