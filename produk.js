
// ==========================================
// CALÉA — PRODUCT CATALOG
// Romantic Everyday Fashion Collection
// ==========================================

// ARRAY OF PRODUCT OBJECTS
const products = [
  {
    id: 1,
    name: "Rosalie Blouse",
    category: "Feminine",
    price: 189000,
    label: "BESTSELLER",
    image: "https://img.alissa.se/vero_moda_-_blus_vmgeorgina_ls_shirt_-_rosa_-_36_38_aNtXmeMIt?tr=w-600%2Car-458-660",
    description: "Blouse lembut untuk tampilan manis sehari-hari."
  },
  {
    id: 2,
    name: "Amora Midi Dress",
    category: "Feminine",
    price: 289000,
    label: "NEW",
    image: "https://cdn.shopify.com/s/files/1/1084/7742/products/113_802a21b3-b2d5-4b3a-99dc-f768f3576df5_800x.jpg?v=1643253681",
    description: "Dress feminin dengan siluet yang anggun."
  },
  {
    id: 3,
    name: "Daily Muse Shirt",
    category: "Casual",
    price: 159000,
    label: "",
    image: "https://media.everlane.com/image/upload/c_fill%2Cw_3840%2Car_1%3A1%2Cq_auto%2Cdpr_1.0%2Cf_auto%2Cfl_progressive%3Asteep/i/3319607f_c91e",
    description: "Kemeja santai yang mudah dipadukan."
  },
  {
    id: 4,
    name: "Clara Knit Cardigan",
    category: "Layers",
    price: 229000,
    label: "LOVED",
    image: "https://i5.walmartimages.com/asr/db2e40a1-eeb7-4f20-9bc2-e53dd042cd3d.a4bc96ad214bb88ec72b201a61a57f31.jpeg",
    description: "Cardigan nyaman untuk sentuhan akhir outfit."
  },
  {
    id: 5,
    name: "Petal Skirt",
    category: "Feminine",
    price: 199000,
    label: "",
    image: "https://ownyourdrama.com/cdn/shop/files/pink_Flowy_pleated_skirt_with_belt_1200x1200.jpg?v=1757721973",
    description: "Rok manis untuk gaya romantic look."
  },
  {
    id: 6,
    name: "Weekend Denim",
    category: "Casual",
    price: 249000,
    label: "",
    image: "https://nudie.centracdn.net/client/dynamic/images/8176_bd8bac5306-114530_hightop_tilde_blue_reality_04_flatshot-2400.jpg",
    description: "Denim andalan untuk aktivitas harian."
  },
  {
    id: 7,
    name: "Luna Soft Top",
    category: "Casual",
    price: 139000,
    label: "NEW",
    image: "https://static.wixstatic.com/media/44bf55_35120323a4174c14bb08e7bcc71337da~mv2.jpg/v1/fill/w_980%2Ch_1470%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/44bf55_35120323a4174c14bb08e7bcc71337da~mv2.jpg",
    description: "Atasan simpel dengan detail yang lembut."
  },
  {
    id: 8,
    name: "Élodie Tweed Blazer",
    category: "Layers",
    price: 259000,
    label: "",
    image: "https://www.belleandbloom.com/cdn/shop/products/1-Princess-Polly-Beige-Marle-Front_181ecd64-c175-4796-acd8-c314781f8d56.jpg?v=1685334664",
    description: "Blazer tweed beige untuk tampilan chic dan elegan."
  }
];

// PILIHAN UKURAN
const sizes = ["XS", "S", "M", "L", "XL"];

// FORMAT HARGA RUPIAH
function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);
}

// MENAMPILKAN PRODUK
function renderProducts(list) {
  const grid = document.querySelector("#productGrid");
  const count = document.querySelector("#productCount");
  const emptyMessage = document.querySelector("#emptyMessage");

  if (!grid || !count || !emptyMessage) return;

  grid.innerHTML = "";

  // LOOPING DATA PRODUK
  list.forEach(function(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-photo-wrap">

        <img
          class="product-photo"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/600x750/F8E4EC/76566F?text=CALEA';"
        >

        ${
          product.label
          ? `<span class="product-label">${product.label}</span>`
          : ""
        }

        <span class="product-category">
          ${product.category}
        </span>

      </div>

      <div class="product-info">

        <div class="product-title-row">
          <h2>${product.name}</h2>
          <span class="product-heart">♡</span>
        </div>

        <p class="product-description">
          ${product.description}
        </p>

        <strong class="product-price">
          ${formatRupiah(product.price)}
        </strong>

        <label
          class="size-label"
          for="size-${product.id}"
        >
          Choose size
        </label>

        <select
          class="size-select"
          id="size-${product.id}"
        >
          <option value="">Select size</option>

          ${sizes.map(size =>
            `<option value="${size}">${size}</option>`
          ).join("")}

        </select>

        <button
          class="add-cart-button"
          type="button"
          data-product-id="${product.id}"
        >
          Add to cart
          <span>＋</span>
        </button>

      </div>
    `;

    grid.appendChild(card);
  });

  count.textContent = `${list.length} lovely pieces`;
  emptyMessage.hidden = list.length !== 0;
}

// SEARCH DAN FILTER PRODUK
function filterProducts() {
  const searchInput = document.querySelector("#searchInput");
  const categoryFilter = document.querySelector("#categoryFilter");

  if (!searchInput || !categoryFilter) return;

  const keyword = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;

  const filtered = products.filter(function(product) {
    const matchName = product.name
      .toLowerCase()
      .includes(keyword);

    const matchCategory =
      category === "all" ||
      product.category === category;

    return matchName && matchCategory;
  });

  renderProducts(filtered);
}

// MENAMBAHKAN PRODUK KE KERANJANG
function addToCart(productId, selectedSize) {
  const product = products.find(
    item => item.id === productId
  );

  if (!product) return;

  // VALIDASI UKURAN
  if (!selectedSize) {
    showToast("Please choose a size first ♡");
    return;
  }

  const cart =
    JSON.parse(localStorage.getItem("caleaCart")) || [];

  const existingItem = cart.find(
    item =>
      item.id === productId &&
      item.size === selectedSize
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      quantity: 1
    });
  }

  localStorage.setItem(
    "caleaCart",
    JSON.stringify(cart)
  );

  updateCartCount();

  showToast(
    `${product.name} (${selectedSize}) added to your cart ♡`
  );
}

// UPDATE JUMLAH KERANJANG
function updateCartCount() {
  const cart =
    JSON.parse(localStorage.getItem("caleaCart")) || [];

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  document.querySelectorAll(".cart-count")
    .forEach(element => {
      element.textContent = totalItems;
    });
}

// NOTIFIKASI
let toastTimer;

function showToast(message) {
  const toast = document.querySelector("#toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(function() {
    toast.classList.remove("show");
  }, 2400);
}

// EVENT LISTENER
document.addEventListener("DOMContentLoaded", function() {

  // Tampilkan semua produk
  renderProducts(products);

  // Perbarui badge keranjang
  updateCartCount();

  // SEARCH MENGGUNAKAN JQUERY
  if (window.jQuery) {
    $("#searchInput").on("input", filterProducts);
    $("#categoryFilter").on("change", filterProducts);
  }

  // EVENT KLIK ADD TO CART
  const productGrid = document.querySelector("#productGrid");

  if (productGrid) {
    productGrid.addEventListener("click", function(event) {
      const button = event.target.closest(
        ".add-cart-button"
      );

      if (!button) return;

      const productId = Number(
        button.dataset.productId
      );

      const sizeSelect = document.querySelector(
        `#size-${productId}`
      );

      if (!sizeSelect) return;

      addToCart(
        productId,
        sizeSelect.value
      );
    });
  }

});
