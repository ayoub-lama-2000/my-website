const cartOverlay = document.getElementById('cart-overlay');
const closeCart = document.getElementById('close-cart');
const cartBtn = document.getElementById('cart-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.getElementById('cart-count');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

/* ---------------- SAFE OPEN / CLOSE ---------------- */

if (cartBtn && cartOverlay) {
    cartBtn.addEventListener('click', () => {
        cartOverlay.classList.add('active');
    });
}

if (closeCart && cartOverlay) {
    closeCart.addEventListener('click', () => {
        cartOverlay.classList.remove('active');
    });
}

if (cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) {
            cartOverlay.classList.remove('active');
        }
    });
}

/* ---------------- CART LOGIC ---------------- */

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    if (cartOverlay) cartOverlay.classList.add('active');
}

function updateQty(id, change) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart();
}

function renderCart() {
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        count += item.qty;
    });

    /* UPDATE COUNT (PARTOUT) */
    if (cartCount) {
        cartCount.textContent = count;
    }

    /* SI OVERLAY EXISTE (shop.html) */
    if (cartItemsContainer && cartTotalPrice) {
        cartItemsContainer.innerHTML = '';

        cart.forEach(item => {
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">${item.price.toFixed(2)} €</div>
                        <div class="cart-item-actions">
                            <button onclick="updateQty('${item.id}', -1)">−</button>
                            <span>${item.qty}</span>
                            <button onclick="updateQty('${item.id}', 1)">+</button>
                        </div>
                    </div>
                </div>
            `;
        });

        cartTotalPrice.textContent = `${total.toFixed(2)} €`;
    }
}

/* ---------------- INIT ---------------- */
renderCart();

/* ---------------- ADD TO CART BUTTONS ---------------- */
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        addToCart({
            id: btn.dataset.id,
            title: btn.dataset.title,
            price: parseFloat(btn.dataset.price),
            image: btn.dataset.image
        });
    });
});

/* ---------------- CHECKOUT ---------------- */
const checkoutBtn = document.querySelector('.cart-checkout');

if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Votre panier est vide");
            return;
        }
        window.location.href = "paiement.html";
    });
}
