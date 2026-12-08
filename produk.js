// CALÉA — katalog produk
// Pastikan folder assets/products ikut di-upload ke GitHub.

const products = [
    {
        id: 1,
        name: "Rosalie Blouse",
        category: "Feminine",
        price: 189000,
        label: "BESTSELLER",
        image: "assets/products/rosalie-blouse.jpg"
    },
    {
        id: 2,
        name: "Amora Midi Dress",
        category: "Dresses",
        price: 289000,
        label: "NEW",
        image: "assets/products/amora-midi-dress.jpg"
    },
    {
        id: 3,
        name: "Celeste Cardigan",
        category: "Knitwear",
        price: 239000,
        label: "",
        image: "assets/products/celeste-cardigan.jpg"
    },
    {
        id: 4,
        name: "Luna Ribbon Top",
        category: "Feminine",
        price: 169000,
        label: "LOVED",
        image: "assets/products/luna-ribbon-top.jpg"
    },
    {
        id: 5,
        name: "Elodie Skirt",
        category: "Bottoms",
        price: 219000,
        label: "",
        image: "assets/products/elodie-skirt.jpg"
    },
    {
        id: 6,
        name: "Daisy Knit Top",
        category: "Knitwear",
        price: 199000,
        label: "NEW",
        image: "assets/products/daisy-knit-top.jpg"
    },
    {
        id: 7,
        name: "Sienna Everyday Pants",
        category: "Bottoms",
        price: 259000,
        label: "",
        image: "assets/products/sienna-everyday-pants.jpg"
    },
    {
        id: 8,
        name: "Mila Floral Dress",
        category: "Dresses",
        price: 319000,
        label: "BESTSELLER",
        image: "assets/products/mila-floral-dress.jpg"
    }
];

function productRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

function addProductToCart(id, size) {
    const product = products.find(item => item.id === Number(id));

    if (!product) return;

    if (!size) {
        showToast("Pilih ukuran terlebih dahulu ya ♡");
        return;
    }

    const cart = getCartData();
    const existing = cart.find(item =>
        item.id === product.id && item.size === size
    );

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            ...product,
            size: size,
            quantity: 1
        });
    }

    localStorage.setItem("caleaCart", JSON.stringify(cart));
    updateCartCount();
    showToast(product.name + " berhasil ditambahkan ke bag ♡");
}

function renderProducts() {
    const grid = document.getElementById("productGrid");
    const count = document.getElementById("productCount");
    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");

    if (!grid) return;

    const keyword = (searchInput?.value || "").trim().toLowerCase();
    const category = categoryFilter?.value || "All";

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword);
        const matchesCategory = category === "All" || product.category === category;
        return matchesSearch && matchesCategory;
    });

    if (count) {
        count.textContent = filteredProducts.length + " pieces";
    }

    if (filteredProducts.length === 0) {
        grid.innerHTML = '<p class="empty-message">Produk tidak ditemukan ♡</p>';
        return;
    }

    grid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">
            <div class="product-photo-wrap">
                ${product.label ? `<span class="product-label">${product.label}</span>` : ""}
                <img
                    class="product-photo"
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null; this.src='https://placehold.co/600x750/f8eaf1/76566f?text=CALEA'"
                >
            </div>

            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <div class="product-price">${productRupiah(product.price)}</div>

                <div class="product-actions">
                    <select id="size-${product.id}" aria-label="Ukuran ${product.name}">
                        <option value="">Size</option>
                        <option value="XS">XS</option>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                    </select>
                    <button class="btn" type="button"
                        onclick="addProductToCart(${product.id}, document.getElementById('size-${product.id}').value)">
                        Add to bag
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

document.addEventListener("DOMContentLoaded", function () {
    renderProducts();

    document.getElementById("productSearch")?.addEventListener("input", renderProducts);
    document.getElementById("categoryFilter")?.addEventListener("change", renderProducts);
});
