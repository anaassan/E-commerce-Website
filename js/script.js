
const products = [
    {
        id: 1,
        name: "Handbag",
        category: "Fashion",
        price: 35,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 2,
        name: "Headphones",
        category: "Electronics",
        price: 55,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 3,
        name: "Skincare",
        category: "Beauty",
        price: 25,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
    },
    {
        id: 4,
        name: "Shoes",
        category: "Fashion",
        price: 60,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 5,
        name: "Watch",
        category: "Electronics",
        price: 75,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 6,
        name: "Perfume",
        category: "Beauty",
        price: 30,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
    }
];

let cart = JSON.parse(localStorage.getItem("shopCart")) || [];

const productList = document.getElementById("product-list");

function displayProducts(list) {
    productList.innerHTML = "";

    if (list.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>$${product.price.toFixed(2)}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function saveCart() {
    localStorage.setItem("shopCart", JSON.stringify(cart));
    updateCart();
}

function addToCart(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        const product = products.find(product => product.id === id);
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    alert("Product added to cart!");
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-count").textContent = count;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        cartItems.innerHTML += `
            <div class="cart-row">
                <span>${item.name}</span>
                <span>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </span>
                <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-total").textContent = total.toFixed(2);
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
}

function removeItem(id) {
    cart = cart.filter(product => product.id !== id);
    saveCart();
}

function toggleCart() {
    const panel = document.getElementById("cart-panel");
    panel.hidden = !panel.hidden;

    document.getElementById("checkout-panel").hidden = true;

    if (!panel.hidden) {
        panel.scrollIntoView({ behavior: "smooth" });
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("cart-panel").hidden = true;

    const panel = document.getElementById("checkout-panel");
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth" });
}

document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) return;

    const name = document.getElementById("customer-name").value.trim();

    document.getElementById("order-message").textContent =
        `Thank you ${name}! Your order has been received.`;

    cart = [];
    saveCart();

    this.reset();
    document.getElementById("checkout-panel").hidden = true;

    document.getElementById("order-message").scrollIntoView({
        behavior: "smooth"
    });
});

function filterProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    const sort = document.getElementById("sort").value;

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(search);
        const matchesCategory = category === "all" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}

document.getElementById("search").addEventListener("input", filterProducts);
document.getElementById("category").addEventListener("change", filterProducts);
document.getElementById("sort").addEventListener("change", filterProducts);

displayProducts(products);
updateCart();
