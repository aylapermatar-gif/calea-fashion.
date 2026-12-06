
// CALÉA — interaksi umum semua halaman

// Fungsi untuk memperbarui jumlah barang di keranjang
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("caleaCart")) || [];

  const totalItems = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0), 0
  );

  document.querySelectorAll(".cart-count").forEach(element => {
    element.textContent = totalItems;
  });
}

document.addEventListener("DOMContentLoaded", function () {

  // Navigasi mobile
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  // Tahun footer
  const yearElement = document.querySelector("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Update jumlah keranjang
  updateCartCount();
});
