// CALÉA — ringkasan checkout dan validasi form
const CHECKOUT_SHIPPING_COST = 15000;

function checkoutRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(value);
}

function showCheckoutSummary() {
  const cart = JSON.parse(localStorage.getItem("caleaCart")) || [];
  const content = document.querySelector("#checkoutContent");
  const empty = document.querySelector("#checkoutEmpty");
  const list = document.querySelector("#checkoutItems");

  if (cart.length === 0) {
    content.hidden = true;
    empty.hidden = false;
    return;
  }

  content.hidden = false;
  empty.hidden = true;
  list.innerHTML = "";

  cart.forEach(item => {
    const line = document.createElement("div");
    line.className = "checkout-product-line";
    line.innerHTML = `<span>${item.name} · ${item.size} × ${item.quantity}</span><strong>${checkoutRupiah(item.price * item.quantity)}</strong>`;
    list.appendChild(line);
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector("#checkoutSubtotal").textContent = checkoutRupiah(subtotal);
  document.querySelector("#checkoutShipping").textContent = checkoutRupiah(CHECKOUT_SHIPPING_COST);
  document.querySelector("#checkoutTotal").textContent = checkoutRupiah(subtotal + CHECKOUT_SHIPPING_COST);
}

document.addEventListener("DOMContentLoaded", function () {
  showCheckoutSummary();

  document.querySelector("#checkoutForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const cart = JSON.parse(localStorage.getItem("caleaCart")) || [];
    if (cart.length === 0) {
      showCheckoutSummary();
      return;
    }

    if (!this.reportValidity()) return;

    const formData = new FormData(this);
    const customerName = formData.get("customerName").trim();
    const orderCode = "CL-" + Date.now().toString().slice(-7);

    // Simpan catatan pesanan demo di browser; bukan transaksi/pembayaran nyata.
    const order = {
      orderCode,
      customerName,
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      payment: formData.get("payment"),
      items: cart,
      createdAt: new Date().toISOString()
    };
    localStorage.setItem("caleaLastOrder", JSON.stringify(order));
    localStorage.removeItem("caleaCart");

    document.querySelector("#checkoutContent").hidden = true;
    document.querySelector("#orderSuccess").hidden = false;
    document.querySelector("#successName").textContent = customerName;
    document.querySelector("#orderNumber").textContent = `Order number: ${orderCode}`;
    updateCartCount();
  });
});
