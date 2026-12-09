// Логіка головної сторінки.

function showCategory(category, button) {

    const container = document.getElementById("product-grid");

    container.innerHTML = "";

    products[category].forEach((product, i) => {

        container.innerHTML += `
            <div class="card">

                <h5>${product.name.replace(/</g, "&lt;")}</h5>

                <img
                    src="${product.image}"
                    alt="${product.name.replace(/"/g, "&quot;")}"
                    class="qaz_img"
                >

                <p>${product.description}</p>

                <div class="card-bottom">
                    <span>${product.price}</span>
                    <button onclick="selectProduct('${category}', ${i}, this)">вибрати</button>
                </div>

            </div>
        `;

    });

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

// Натискання "вибрати" -> запис у cookie
function selectProduct(category, index, button) {
    addToCart(category, index);
    button.textContent = "додано ✓";
    setTimeout(() => { button.textContent = "вибрати"; }, 1000);
}

showCategory("food", document.querySelector(".category"));
