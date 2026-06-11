
/* Restaurant business premium features */

const CART_KEY = "restaurant_cart_items";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
  catch(e) { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(name, priceText) {
  const cart = getCart();
  const price = parseInt(String(priceText || "").replace(/[^0-9]/g, "")) || 0;
  const existing = cart.find(item => item.name === name);
  if(existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1, note: "" });
  }
  saveCart(cart);
  renderCart();
  openCart();
}

function removeFromCart(name) {
  const cart = getCart().filter(item => item.name !== name);
  saveCart(cart);
  renderCart();
}

function changeQty(name, delta) {
  const cart = getCart();
  const item = cart.find(i => i.name === name);
  if(item) {
    item.qty += delta;
    if(item.qty <= 0) {
      removeFromCart(name);
      return;
    }
  }
  saveCart(cart);
  renderCart();
}

function cartTotal() {
  return getCart().reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function updateCartBadge() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count);
}

function openCart() {
  const drawer = document.querySelector(".cart-drawer");
  if(drawer) drawer.classList.add("open");
}

function closeCart() {
  const drawer = document.querySelector(".cart-drawer");
  if(drawer) drawer.classList.remove("open");
}

function renderCart() {
  const list = document.querySelector(".cart-items");
  const total = document.querySelector(".cart-total strong");
  if(!list || !total) return;
  const cart = getCart();
  if(cart.length === 0) {
    list.innerHTML = '<p class="cart-empty">Votre panier est vide.</p>';
  } else {
    list.innerHTML = cart.map(item => `
      <div class="cart-row">
        <div>
          <b>${item.name}</b>
          <span>${item.price} DH × ${item.qty}</span>
        </div>
        <div class="cart-actions-mini">
          <button onclick="changeQty('${item.name.replace(/'/g, "\\'")}', -1)">−</button>
          <button onclick="changeQty('${item.name.replace(/'/g, "\\'")}', 1)">+</button>
          <button onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')">×</button>
        </div>
      </div>
    `).join("");
  }
  total.textContent = cartTotal() + " DH";
}

function sendCartWhatsApp() {
  const cart = getCart();
  if(cart.length === 0) {
    openWhatsApp("Bonjour, je souhaite passer une commande.");
    return;
  }
  const lines = cart.map(item => `- ${item.name} x${item.qty} = ${item.price * item.qty} DH`).join("%0A");
  const msg = `Bonjour, je souhaite commander chez Restaurant.%0A%0A${lines}%0A%0ATotal: ${cartTotal()} DH`;
  window.open(`https://wa.me/212537770777?text=${msg}`, "_blank");
}

function showReservationPopup() {
  if(localStorage.getItem("reservation_popup_closed")) return;
  setTimeout(() => {
    const popup = document.querySelector(".reservation-popup");
    if(popup) popup.classList.add("show");
  }, 1800);
}

function closeReservationPopup() {
  localStorage.setItem("reservation_popup_closed", "1");
  const popup = document.querySelector(".reservation-popup");
  if(popup) popup.classList.remove("show");
}

function setLang(lang) {
  document.documentElement.setAttribute("data-lang", lang);
  localStorage.setItem("site_lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderCart();
  const savedLang = localStorage.getItem("site_lang") || "fr";
  setLang(savedLang);
  showReservationPopup();
});
