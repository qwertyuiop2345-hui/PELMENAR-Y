// Сторінка корзини: читає товари з cookie

function renderBasket() {
    const list = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    const items = getCartItems();

    list.innerHTML = "";

    if (items.length === 0) {
        const empty = document.createElement("p");
        empty.className = "cart-empty";
        empty.textContent = "Корзина порожня";
        list.appendChild(empty);
        totalEl.textContent = "";
        return;
    }

    let total = 0;

    items.forEach(({ key, product, qty }) => {
        const price = parsePrice(product.price);
        total += price * qty;

        const row = document.createElement("div");
        row.className = "cart-item";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.className = "cart-item-img";

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const priceEl = document.createElement("p");
        priceEl.textContent = price * qty + "₴";

        info.append(name, priceEl);

        const controls = document.createElement("div");
        controls.className = "cart-item-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.onclick = () => { changeQty(key, -1); renderBasket(); };

        const count = document.createElement("span");
        count.textContent = qty;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = () => { changeQty(key, 1); renderBasket(); };

        const del = document.createElement("button");
        del.textContent = "✕";
        del.className = "cart-item-remove";
        del.onclick = () => { removeFromCart(key); renderBasket(); };

        controls.append(minus, count, plus, del);
        row.append(img, info, controls);
        list.appendChild(row);
    });

    totalEl.textContent = "Разом: " + total + "₴";
}

document.getElementById("order-button").addEventListener("click", () => {
    if (getCart().length === 0) {
        alert("Корзина порожня");
        return;
    }
    clearCart();
    renderBasket();
    alert("Дякуємо! Замовлення оформлено.");
});

renderBasket();
