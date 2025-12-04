
async function loadProducts() {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    renderProducts(data);
}
function renderProducts(products) {
    const main = document.querySelector(".obsi");
    products.forEach((item) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <div class="cardImage">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cardTXT">${item.title}</div>
            <div class="cardButtons">
                <button onclick="addToWish(${item.id})">Add to Wish</button>
                <button onclick="addToBasket(${item.id})">Add to Basket</button>
            </div>
        `;
        main.appendChild(card);
    });
}
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
function addToWish(id) {
    if (!wishlist.includes(id)) {
        wishlist.push(id);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        alert("Wishlist-e elave edildi");
    } else {
        alert("Artiq var");
    }
}
let basket = JSON.parse(localStorage.getItem("basket")) || [];
function addToBasket(id) {
    if (!basket.includes(id)) {
        basket.push(id);
        localStorage.setItem("basket", JSON.stringify(basket));
        alert("Basket-e elave edildi");
    } else {
        alert("Artiq var");
    }
}
loadProducts();

const searchForm = document.querySelector("form");
const searchInput = document.querySelector("input[type='search']");

searchForm.addEventListener("submit", async function(e) {
    e.preventDefault(); 
    const query = searchInput.value.toLowerCase(); 
    const container = document.querySelector(".obsi");
    container.innerHTML = "";
    const response = await fetch("https://fakestoreapi.com/products");
    const products = await response.json();
    const filtered = products.filter(item => item.title.toLowerCase().includes(query));
    if (filtered.length === 0) {
        container.innerHTML = "<p>Heç bir məhsul tapılmadı</p>";
        return;
    }
    filtered.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <div class="cardImage">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cardTXT">${item.title}</div>
            <div class="cardButtons">
                <button class="add-basket" data-id="${item.id}">Basketə əlavə et</button>
                <button class="add-wish" data-id="${item.id}">Wishə əlavə et</button>
            </div>
        `;
        container.appendChild(card);
    });
});
