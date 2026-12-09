// Корзина на cookie. Підключати ПІСЛЯ products.js

const CART_COOKIE = "pelmenariy_cart";

// ---------- cookie ----------
function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + "=" + encodeURIComponent(value) +
        "; expires=" + expires + "; path=/; SameSite=Lax";
}

function getCookie(name) {
    const parts = document.cookie.split("; ");
    for (const part of parts) {
        const eq = part.indexOf("=");
        if (part.slice(0, eq) === name) {
            return decodeURIComponent(part.slice(eq + 1));
        }
    }
    return null;
}

// ---------- корзина ----------
// У cookie зберігаємо тільки [{k: "food:0", q: 2}, ...]
function getCart() {
    try {
        const data = JSON.parse(getCookie(CART_COOKIE) || "[]");
        return Array.isArray(data) ? data : [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    setCookie(CART_COOKIE, JSON.stringify(cart), 7);
    updateCartCount();
}

function addToCart(category, index) {
    const key = category + ":" + index;
    const cart = getCart();
    const item = cart.find(i => i.k === key);
    if (item) {
        item.q += 1;
    } else {
        cart.push({ k: key, q: 1 });
    }
    saveCart(cart);
}

function changeQty(key, delta) {
    let cart = getCart();
    const item = cart.find(i => i.k === key);
    if (!item) return;
    item.q += delta;
    if (item.q <= 0) {
        cart = cart.filter(i => i.k !== key);
    }
    saveCart(cart);
}

function removeFromCart(key) {
    saveCart(getCart().filter(i => i.k !== key));
}

function clearCart() {
    saveCart([]);
}

function parsePrice(price) {
    return parseInt(String(price).replace(/\D/g, ""), 10) || 0;
}

// Повні дані товарів у корзині
function getCartItems() {
    const result = [];
    getCart().forEach(({ k, q }) => {
        const [category, index] = k.split(":");
        const product = products[category] && products[category][index];
        if (product) {
            result.push({ key: k, product: product, qty: q });
        }
    });
    return result;
}

// Лічильник на кнопці "корзина"
function updateCartCount() {
    const el = document.getElementById("cart-count");
    if (!el) return;
    const total = getCart().reduce((sum, i) => sum + i.q, 0);
    el.textContent = total > 0 ? "(" + total + ")" : "";
}

document.addEventListener("DOMContentLoaded", updateCartCount);
