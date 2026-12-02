// ==========================================
// WYZ ATELIER — JAVASCRIPT
// Wool. Yarn. Zen.
// ==========================================


// 1. PRODUCTS
// ==========================================

const products = [
    {
        id: 1,
        name: "Blush Crochet Bag",
        category: "bags",
        price: 280,
        badge: "Bestseller",
        description: "A handmade bag with a soft and elegant touch.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
    },
    {
        id: 2,
        name: "Daisy Flower Bouquet",
        category: "flowers",
        price: 150,
        badge: "Handmade",
        description: "A little bouquet that never fades.",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700"
    },
    {
        id: 3,
        name: "Cute Crochet Bear",
        category: "toys",
        price: 190,
        badge: "Popular",
        description: "A cute handmade companion.",
        image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700"
    },
    {
        id: 4,
        name: "Soft Home Cushion",
        category: "decor",
        price: 220,
        badge: "New",
        description: "Add a cozy touch to your space.",
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=700"
    },
    {
        id: 5,
        name: "Mini Pink Tote",
        category: "bags",
        price: 240,
        badge: "New",
        description: "A lovely everyday crochet bag.",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700"
    },
    {
        id: 6,
        name: "Sunflower Crochet",
        category: "flowers",
        price: 85,
        badge: "Cute gift",
        description: "A cheerful handmade sunflower.",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700"
    },
    {
        id: 7,
        name: "Little Bunny",
        category: "toys",
        price: 175,
        badge: "Handmade",
        description: "A sweet little crochet bunny.",
        image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700"
    },
    {
        id: 8,
        name: "Crochet Wall Decor",
        category: "decor",
        price: 130,
        badge: "Limited",
        description: "A decorative handmade detail.",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
    }
];


// 2. SELECT HTML ELEMENTS
// ==========================================

const productList = document.getElementById("product-list");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sort-products");

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");

const favoriteItems = document.getElementById("favorite-items");


// 3. CART AND FAVORITES
// ==========================================

let cart = JSON.parse(localStorage.getItem("wyz-cart")) || [];
let favorites = JSON.parse(localStorage.getItem("wyz-favorites")) || [];

let currentFilter = "all";
let currentSort = "featured";


// 4. DISPLAY PRODUCTS
// ==========================================

function displayProducts() {

    if (!productList) return;

    let filteredProducts = [...products];

    // Filter products
    if (currentFilter !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === currentFilter
        );
    }

    // Sort products
    if (currentSort === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (currentSort === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (currentSort === "new") {
        filteredProducts.reverse();
    }

    productList.innerHTML = "";

    if (filteredProducts.length === 0) {
        productList.textContent = "No products found.";
        return;
    }

    filteredProducts.forEach(product => {

        const isFavorite = favorites.includes(product.id);

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-badge">
                    ${product.badge}
                </span>

                <button
                    class="product-favorite"
                    data-favorite="${product.id}"
                    aria-label="Add to favorites"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-bottom">

                    <strong class="product-price">
                        ${product.price} MAD
                    </strong>

                    <button
                        class="add-to-cart"
                        data-cart="${product.id}"
                    >
                        Add to cart +
                    </button>

                </div>

            </div>
        `;

        productList.appendChild(card);

    });

}


// 5. FILTER PRODUCTS
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter || "all";

        displayProducts();

    });

});


// 6. SORT PRODUCTS
// ==========================================

if (sortSelect) {

    sortSelect.addEventListener("change", () => {

        currentSort = sortSelect.value;

        displayProducts();

    });

}


// 7. ADD PRODUCTS TO CART
// ==========================================

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    saveCart();

    displayCart();

}


// 8. REMOVE PRODUCT FROM CART
// ==========================================

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();

    displayCart();

}


// 9. CHANGE PRODUCT QUANTITY
// ==========================================

function changeQuantity(productId, amount) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeFromCart(productId);

    } else {

        saveCart();

        displayCart();

    }

}


// 10. SAVE CART
// ==========================================

function saveCart() {

    localStorage.setItem("wyz-cart", JSON.stringify(cart));

}


// 11. DISPLAY CART
// ==========================================

function displayCart() {

    if (!cartItems || !cartCount || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    }

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;
        totalQuantity += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <div>
                <h4>${product.name}</h4>
                <p>${product.price} MAD each</p>
            </div>

            <div class="cart-quantity">

                <button data-minus="${product.id}">−</button>

                <span>${item.quantity}</span>

                <button data-plus="${product.id}">+</button>

            </div>

            <strong>${subtotal} MAD</strong>

            <button
                class="remove-cart-item"
                data-remove="${product.id}"
                aria-label="Remove product"
            >
                ×
            </button>

        `;

        cartItems.appendChild(cartItem);

    });

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = total + " MAD";

}


// 12. FAVORITES
// ==========================================

function toggleFavorite(productId) {

    if (favorites.includes(productId)) {

        favorites = favorites.filter(id => id !== productId);

    } else {

        favorites.push(productId);

    }

    localStorage.setItem(
        "wyz-favorites",
        JSON.stringify(favorites)
    );

    displayProducts();

    displayFavorites();

}


// 13. DISPLAY FAVORITES
// ==========================================

function displayFavorites() {

    if (!favoriteItems) return;

    favoriteItems.innerHTML = "";

    if (favorites.length === 0) {

        favoriteItems.textContent = "No favorites yet.";

        return;

    }

    favorites.forEach(id => {

        const product = products.find(item => item.id === id);

        if (!product) return;

        const favorite = document.createElement("div");

        favorite.className = "favorite-card";

        favorite.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div>
                <h4>${product.name}</h4>
                <p>${product.price} MAD</p>
            </div>

            <button data-remove-favorite="${product.id}">
                Remove
            </button>

        `;

        favoriteItems.appendChild(favorite);

    });

}


// 14. HANDLE PRODUCT BUTTONS
// ==========================================

document.addEventListener("click", event => {

    const cartButton = event.target.closest("[data-cart]");

    const favoriteButton = event.target.closest("[data-favorite]");

    const removeButton = event.target.closest("[data-remove]");

    const plusButton = event.target.closest("[data-plus]");

    const minusButton = event.target.closest("[data-minus]");

    const removeFavoriteButton =
        event.target.closest("[data-remove-favorite]");


    if (cartButton) {

        addToCart(Number(cartButton.dataset.cart));

    }

    if (favoriteButton) {

        toggleFavorite(Number(favoriteButton.dataset.favorite));

    }

    if (removeButton) {

        removeFromCart(Number(removeButton.dataset.remove));

    }

    if (plusButton) {

        changeQuantity(Number(plusButton.dataset.plus), 1);

    }

    if (minusButton) {

        changeQuantity(Number(minusButton.dataset.minus), -1);

    }

    if (removeFavoriteButton) {

        toggleFavorite(
            Number(removeFavoriteButton.dataset.removeFavorite)
        );

    }

});


// 15. CHECKOUT
// ==========================================

if (checkoutButton) {

    checkoutButton.addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }

        const total = cart.reduce((sum, item) => {

            const product = products.find(p => p.id === item.id);

            return sum + (product ? product.price * item.quantity : 0);

        }, 0);

        alert(
            "Your order total is " + total +
            " MAD.\n\nThis is a demonstration website. " +
            "Online payment is not connected yet."
        );

    });

}


// 16. CUSTOM ORDER FORM
// ==========================================

const customForm = document.getElementById("custom-order-form");
const customMessage = document.getElementById("custom-form-message");

if (customForm) {

    customForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!customForm.reportValidity()) return;

        if (customMessage) {

            customMessage.textContent =
                "Thank you! Your custom order form was completed. " +
                "This demo does not send orders yet.";

        }

        customForm.reset();

    });

}


// 17. COMMISSION FORM
// ==========================================

const commissionForm =
    document.getElementById("commission-form-element");

const commissionMessage =
    document.getElementById("commission-message");

if (commissionForm) {

    commissionForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!commissionForm.reportValidity()) return;

        if (commissionMessage) {

            commissionMessage.textContent =
                "Thank you! Your commission request was completed. " +
                "This demo does not send requests yet.";

        }

        commissionForm.reset();

    });

}


// 18. NEWSLETTER
// ==========================================

const newsletterForm =
    document.getElementById("newsletter-form");

const newsletterMessage =
    document.getElementById("newsletter-message");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!newsletterForm.reportValidity()) return;

        if (newsletterMessage) {

            newsletterMessage.textContent =
                "Thank you for your interest in WYZ Atelier! " +
                "Newsletter subscriptions are not connected yet.";

        }

        newsletterForm.reset();

    });

}


// 19. INITIALIZE WEBSITE
// ==========================================

displayProducts();

displayCart();

displayFavorites();

console.log("WYZ Atelier website is ready!");
