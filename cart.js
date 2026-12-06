// CALÉA — fitur halaman keranjang belanja
const CART_SHIPPING_COST = 15000;

function getCartData() {
  return JSON.parse(localStorage.getItem("caleaCart")) || [];
}

function saveCartData(cart) {
  localStorage.setItem("caleaCart", JSON.stringify(cart));
  updateCartCount();
}

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(value);
}

function renderCart() {
  const cart = getCartData();
  const container = document.querySelector("#cartItems");
  const empty = document.querySelector("#emptyCart");
  const checkoutButton = document.querySelector("#checkoutButton");
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cart.length ? CART_SHIPPING_COST : 0;

  document.querySelector("#cartItemCount").textContent = `${totalQuantity} item`;
  document.querySelector("#cartSubtotal").textContent = rupiah(subtotal);
  document.querySelector("#cartShipping").textContent = rupiah(shipping);
  document.querySelector("#cartTotal").textContent = rupiah(subtotal + shipping);
  container.innerHTML = "";

  if (cart.length === 0) {
    empty.hidden = false;
    checkoutButton.classList.add("disabled-link");
    checkoutButton.setAttribute("aria-disabled", "true");
    return;
  }

  empty.hidden = true;
  checkoutButton.classList.remove("disabled-link");
  checkoutButton.removeAttribute("aria-disabled");

  cart.forEach(item => {
    const row = document.createElement("article");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/160x190/F8E4EC/76566F?text=CALEA'">
      <div class="cart-item-info">
        <h3>${item.name}</h3><p>Size: ${item.size}</p>
        <strong>${rupiah(item.price)}</strong>
        <div class="quantity-controls">
          <button type="button" data-action="decrease" data-id="${item.id}" data-size="${item.size}" aria-label="Kurangi jumlah">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="increase" data-id="${item.id}" data-size="${item.size}" aria-label="Tambah jumlah">＋</button>
          <button type="button" class="remove-item" data-action="remove" data-id="${item.id}" data-size="${item.size}">Remove</button>
        </div>
      </div>`;
    container.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderCart();

  document.querySelector("#cartItems").addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    const size = button.dataset.size;
    const action = button.dataset.action;
    let cart = getCartData();
    const item = cart.find(product => product.id === id && product.size === size);
    if (!item) return;

    if (action === "increase") item.quantity += 1;
    if (action === "decrease") item.quantity -= 1;
    if (action === "remove" || item.quantity <= 0) {
      cart = cart.filter(product => !(product.id === id && product.size === size));
    }

    saveCartData(cart);
    renderCart();
  });

  document.querySelector("#checkoutButton").addEventListener("click", function (event) {
    if (getCartData().length === 0) event.preventDefault();
  });
});
