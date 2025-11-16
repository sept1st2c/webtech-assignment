// Cart Management
const cartKey = "comicverseCart";

function getCart() {
  const cart = localStorage.getItem(cartKey);
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
  loadCartItems();
}

function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const countElements = document.querySelectorAll(".cart-count");
  countElements.forEach((el) => (el.textContent = totalItems));
}

function removeFromCart(comicId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== comicId);
  saveCart(cart);
}

function updateQuantity(comicId, newQuantity) {
  const cart = getCart();
  const item = cart.find((i) => i.id === comicId);
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(comicId);
    } else {
      item.quantity = newQuantity;
      saveCart(cart);
    }
  }
}

// Mobile Navigation
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// Calculate Cart Totals
function calculateTotals() {
  const cart = getCart();
  let subtotal = 0;

  cart.forEach((item) => {
    const comic = comicsData.find((c) => c.id === item.id);
    if (comic) {
      subtotal += comic.price * item.quantity;
    }
  });

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return { subtotal, tax, total };
}

// Update Cart Summary
function updateCartSummary() {
  const { subtotal, tax, total } = calculateTotals();

  document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("tax").textContent = `$${tax.toFixed(2)}`;
  document.getElementById("total").textContent = `$${total.toFixed(2)}`;
}

// Create Cart Item HTML
function createCartItemHTML(item, comic) {
  const itemTotal = comic.price * item.quantity;

  return `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image" style="background: url('${
              comic.coverImage
            }') center/cover, ${comic.coverGradient}">
            </div>
            
            <div class="cart-item-details">
                <h3><a href="comic-detail.html?id=${comic.id}">${
    comic.title
  }</a></h3>
                <p class="cart-item-publisher">${comic.publisher}</p>
                <p class="cart-item-price">$${comic.price.toFixed(2)} each</p>
                
                <div class="cart-item-controls">
                    <div class="cart-quantity-control">
                        <button class="cart-quantity-btn decrease-qty" data-id="${
                          item.id
                        }">−</button>
                        <span class="cart-quantity-value">${
                          item.quantity
                        }</span>
                        <button class="cart-quantity-btn increase-qty" data-id="${
                          item.id
                        }">+</button>
                    </div>
                </div>
            </div>
            
            <div class="cart-item-actions">
                <button class="remove-btn" data-id="${item.id}">Remove</button>
                <div class="item-total">$${itemTotal.toFixed(2)}</div>
            </div>
        </div>
    `;
}

// Load Cart Items
function loadCartItems() {
  const cart = getCart();
  const emptyCart = document.getElementById("empty-cart");
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartItemsDiv = document.getElementById("cart-items");

  if (cart.length === 0) {
    emptyCart.style.display = "block";
    cartItemsContainer.style.display = "none";
    return;
  }

  emptyCart.style.display = "none";
  cartItemsContainer.style.display = "grid";

  const cartItemsHTML = cart
    .map((item) => {
      const comic = comicsData.find((c) => c.id === item.id);
      return comic ? createCartItemHTML(item, comic) : "";
    })
    .join("");

  cartItemsDiv.innerHTML = cartItemsHTML;
  updateCartSummary();

  // Add event listeners
  addCartEventListeners();
}

// Add Event Listeners to Cart Items
function addCartEventListeners() {
  // Increase quantity
  document.querySelectorAll(".increase-qty").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const comicId = e.target.dataset.id;
      const cart = getCart();
      const item = cart.find((i) => i.id === comicId);
      if (item && item.quantity < 99) {
        updateQuantity(comicId, item.quantity + 1);
      }
    });
  });

  // Decrease quantity
  document.querySelectorAll(".decrease-qty").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const comicId = e.target.dataset.id;
      const cart = getCart();
      const item = cart.find((i) => i.id === comicId);
      if (item && item.quantity > 1) {
        updateQuantity(comicId, item.quantity - 1);
      }
    });
  });

  // Remove item
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const comicId = e.target.dataset.id;
      if (confirm("Remove this item from cart?")) {
        removeFromCart(comicId);
      }
    });
  });
}

// Checkout Modal
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const closeModalBtn = document.getElementById("close-modal");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    checkoutModal.classList.add("show");
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", () => {
    checkoutModal.classList.remove("show");
    // Clear cart
    localStorage.removeItem(cartKey);
    loadCartItems();
    updateCartCount();
  });
}

// Close modal when clicking outside
checkoutModal.addEventListener("click", (e) => {
  if (e.target === checkoutModal) {
    checkoutModal.classList.remove("show");
  }
});

// Initialize
loadCartItems();
updateCartCount();
