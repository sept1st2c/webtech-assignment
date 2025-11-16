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

// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
    });
  });
}

// Carousel Functionality
let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-slide");
const dotsContainer = document.querySelector(".carousel-dots");

function createDots() {
  if (!dotsContainer) return;

  slides.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function showSlide(n) {
  if (slides.length === 0) return;

  slides.forEach((slide) => slide.classList.remove("active"));
  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot) => dot.classList.remove("active"));

  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function goToSlide(n) {
  showSlide(n);
}

// Auto-advance carousel
let carouselInterval;
function startCarousel() {
  if (slides.length > 0) {
    carouselInterval = setInterval(nextSlide, 5000);
  }
}

function stopCarousel() {
  clearInterval(carouselInterval);
}

// Carousel controls
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    prevSlide();
    stopCarousel();
    startCarousel();
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    nextSlide();
    stopCarousel();
    startCarousel();
  });
}

// Create Comic Card HTML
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

// Load Homepage Comics
function loadHomepageComics() {
  const newReleasesContainer = document.getElementById("new-releases");
  const popularSeriesContainer = document.getElementById("popular-series");

  if (newReleasesContainer) {
    const newReleases = comicsData
      .filter((comic) => comic.newRelease)
      .slice(0, 4);
    newReleasesContainer.innerHTML = newReleases.map(createComicCard).join("");
  }

  if (popularSeriesContainer) {
    const popularSeries = comicsData
      .filter((comic) => comic.popular)
      .slice(0, 4);
    popularSeriesContainer.innerHTML = popularSeries
      .map(createComicCard)
      .join("");
  }
}

// Initialize Homepage
if (
  window.location.pathname.endsWith("index.html") ||
  window.location.pathname === "/"
) {
  createDots();
  startCarousel();
  loadHomepageComics();
}

// Initialize cart count on all pages
updateCartCount();
