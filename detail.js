// Cart Management
const cartKey = "comicverseCart";

function getCart() {
  const cart = localStorage.getItem(cartKey);
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(comicId, quantity = 1) {
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === comicId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id: comicId, quantity });
  }

  saveCart(cart);
}

function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const countElements = document.querySelectorAll(".cart-count");
  countElements.forEach((el) => (el.textContent = totalItems));
}

// Mobile Navigation
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// Get Comic ID from URL
function getComicIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

// Show Toast Notification
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");
  toastMessage.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Create Comic Card for Related Comics
function createComicCard(comic) {
  return `
        <div class="comic-card" onclick="window.location.href='comic-detail.html?id=${
          comic.id
        }'">
            ${comic.newRelease ? '<span class="comic-badge">NEW</span>' : ""}
            <div class="comic-card-image" style="background: url('${
              comic.coverImage
            }') center/cover, ${comic.coverGradient}">
                <div class="cover-overlay"></div>
            </div>
            <div class="comic-card-content">
                <h3>${comic.title}</h3>
                <p class="comic-publisher">${comic.publisher}</p>
                <p class="comic-price">${comic.price.toFixed(2)}</p>
            </div>
        </div>
    `;
}

// Load Comic Details
function loadComicDetails() {
  const comicId = getComicIdFromUrl();
  const comic = comicsData.find((c) => c.id === comicId);

  if (!comic) {
    document.getElementById("detail-content").innerHTML = `
            <div class="loading">
                <h2>Comic not found</h2>
                <p><a href="browse.html">Return to browse</a></p>
            </div>
        `;
    return;
  }

  // Update page title
  document.title = `${comic.title} - ComicVerse Hub`;

  // Create detail HTML
  const detailHTML = `
        <div class="detail-cover-container">
            <div class="detail-cover" style="background: url('${
              comic.coverImage
            }') center/cover, ${comic.coverGradient}">
                <div class="cover-zoom"></div>
            </div>
        </div>
        
        <div class="detail-info">
            <h1>${comic.title}</h1>
            
            <div class="detail-meta">
                <div class="meta-item">
                    <span class="meta-label">Publisher</span>
                    <span class="meta-value">${comic.publisher}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Genre</span>
                    <span class="meta-value">
                        <span class="genre-badge">${comic.genre}</span>
                    </span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Release Date</span>
                    <span class="meta-value">${new Date(
                      comic.releaseDate
                    ).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Price</span>
                    <span class="meta-value detail-price">$${comic.price.toFixed(
                      2
                    )}</span>
                </div>
            </div>
            
            <div class="detail-creators">${comic.creators}</div>
            
            <div class="detail-description">
                <h2>Description</h2>
                <p>${comic.description}</p>
            </div>
            
            <div class="detail-synopsis">
                <h3>Synopsis</h3>
                <p>${comic.synopsis}</p>
            </div>
            
            <div class="detail-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" id="decrease-qty">−</button>
                    <span class="quantity-value" id="quantity-value">1</span>
                    <button class="quantity-btn" id="increase-qty">+</button>
                </div>
                <button class="add-to-cart-btn" id="add-to-cart">Add to Cart</button>
            </div>
        </div>
    `;

  document.getElementById("detail-content").innerHTML = detailHTML;

  // Quantity controls
  let quantity = 1;

  document.getElementById("increase-qty").addEventListener("click", () => {
    if (quantity < 99) {
      quantity++;
      document.getElementById("quantity-value").textContent = quantity;
    }
  });

  document.getElementById("decrease-qty").addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      document.getElementById("quantity-value").textContent = quantity;
    }
  });

  // Add to cart
  document.getElementById("add-to-cart").addEventListener("click", () => {
    addToCart(comic.id, quantity);
    showToast(`Added ${quantity} × ${comic.title} to cart!`);
    quantity = 1;
    document.getElementById("quantity-value").textContent = quantity;
  });

  // Load related comics
  loadRelatedComics(comic);
}

// Load Related Comics
function loadRelatedComics(currentComic) {
  const relatedComics = comicsData
    .filter(
      (comic) =>
        comic.publisher === currentComic.publisher &&
        comic.id !== currentComic.id
    )
    .slice(0, 4);

  const relatedContainer = document.getElementById("related-comics");

  if (relatedComics.length > 0) {
    relatedContainer.innerHTML = relatedComics.map(createComicCard).join("");
  } else {
    // Show random comics if no same-publisher comics
    const randomComics = comicsData
      .filter((comic) => comic.id !== currentComic.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);
    relatedContainer.innerHTML = randomComics.map(createComicCard).join("");
  }
}

// Initialize
loadComicDetails();
updateCartCount();
