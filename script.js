// 1. Product Catalog

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        price: 1999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },

    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },

    {
        id: 3,
        name: "Running Shoes",
        price: 1599,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

    {
        id: 4,
        name: "Backpack",
        price: 999,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },

    {
        id: 5,
        name: "Sunglasses",
        price: 799,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },

    {
        id: 6,
        name: "T-Shirt",
        price: 599,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },

    {
        id: 7,
        name: "Digital Camera",
        price: 8999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },

    {
        id: 8,
        name: "Wrist Watch",
        price: 1299,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500"
    }

];


// 2. Select HTML Elements

const productGrid = document.getElementById("product-grid");

const searchInput = document.getElementById("search-input");

const filterButtons = document.querySelectorAll(".filter-btn");

const cartButton = document.getElementById("cart-button");

const cartDrawer = document.getElementById("cart-drawer");

const closeCart = document.getElementById("close-cart");

const cartItems = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");

const cartTotal = document.getElementById("cart-total");

const clearCartButton = document.getElementById("clear-cart");


// 3. Cart Array

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let selectedCategory = "All";


// 4. Display Products

function displayProducts(productList) {

    if (productList.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    productGrid.innerHTML = productList.map(product => `

        <article class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p class="price">₹${product.price}</p>

            <button class="add-btn" data-id="${product.id}">
                Add to Cart
            </button>

        </article>

    `).join("");

}


// 5. Search and Category Filtering

function filterProducts() {

    const searchTerm = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}


// Search Event

searchInput.addEventListener("input", filterProducts);


// Category Filter Events

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});


// 6. Add Products to Cart

productGrid.addEventListener("click", (event) => {

    if (event.target.classList.contains("add-btn")) {

        const productId = Number(event.target.dataset.id);

        addToCart(productId);

    }

});


function addToCart(productId) {

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        const product = products.find(item => item.id === productId);

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// 7. Display Cart Items

function displayCart() {

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty!</p>';

        return;

    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>₹${item.price}</p>

                <div class="quantity-controls">

                    <button data-action="decrease" data-id="${item.id}">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button data-action="increase" data-id="${item.id}">
                        +
                    </button>

                </div>

            </div>

            <button class="remove-btn"
                data-action="remove"
                data-id="${item.id}">
                ✕
            </button>

        </div>

    `).join("");

}


// 8. Increase, Decrease and Remove Items

cartItems.addEventListener("click", (event) => {

    const action = event.target.dataset.action;

    const productId = Number(event.target.dataset.id);

    if (!action) return;

    const item = cart.find(item => item.id === productId);

    if (action === "increase") {

        item.quantity++;

    }

    else if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(item => item.id !== productId);

        }

    }

    else if (action === "remove") {

        cart = cart.filter(item => item.id !== productId);

    }

    updateCart();

});


// 9. Update Cart Count and Total Price

function updateCart() {

    const totalItems = cart.reduce((total, item) => {

        return total + item.quantity;

    }, 0);


    const totalPrice = cart.reduce((total, item) => {

        return total + (item.price * item.quantity);

    }, 0);


    cartCount.textContent = totalItems;

    cartTotal.textContent = totalPrice.toLocaleString("en-IN");


    displayCart();

    // Save cart in Local Storage

    localStorage.setItem("cart", JSON.stringify(cart));

}


// 10. Open and Close Cart Drawer

cartButton.addEventListener("click", () => {

    cartDrawer.classList.add("open");

});


closeCart.addEventListener("click", () => {

    cartDrawer.classList.remove("open");

});


// 11. Clear Cart

clearCartButton.addEventListener("click", () => {

    cart = [];

    updateCart();

});


// 12. Initial Display

displayProducts(products);

updateCart();