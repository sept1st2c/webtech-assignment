// Cart Management (duplicated from script.js for standalone functionality)
const cartKey = "comicverseCart";

function getCart() {
  const cart = localStorage.getItem(cartKey);
  return cart ? JSON.parse(cart) : [];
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

// Filter and Sort State
let currentFilters = {
  publisher: "",
  genre: "",
};
let currentSort = "date";

// Get URL Parameters
function getUrlParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    publisher: params.get("publisher") || "",
    genre: params.get("genre") || "",
  };
}

// Create Comic Card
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

// Display Comics
function displayComics() {
  let comics = [...comicsData];

  // Apply filters
  if (currentFilters.publisher) {
    comics = comics.filter(
      (comic) => comic.publisher === currentFilters.publisher
    );
  }

  if (currentFilters.genre) {
    comics = comics.filter((comic) => comic.genre === currentFilters.genre);
  }

  // Apply sorting
  switch (currentSort) {
    case "price-low":
      comics.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      comics.sort((a, b) => b.price - a.price);
      break;
    case "title":
      comics.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "date":
      comics.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
      break;
  }

  // Update UI
  const browseGrid = document.getElementById("browse-grid");
  const noResults = document.getElementById("no-results");
  const resultsNumber = document.getElementById("results-number");

  if (comics.length === 0) {
    browseGrid.innerHTML = "";
    noResults.style.display = "block";
    resultsNumber.textContent = "0";
  } else {
    browseGrid.innerHTML = comics.map(createComicCard).join("");
    noResults.style.display = "none";
    resultsNumber.textContent = comics.length;
  }
}

// Initialize Filters from URL
function initializeFilters() {
  const urlParams = getUrlParams();

  const publisherFilter = document.getElementById("publisher-filter");
  const genreFilter = document.getElementById("genre-filter");

  if (urlParams.publisher) {
    currentFilters.publisher = urlParams.publisher;
    if (publisherFilter) {
      publisherFilter.value = urlParams.publisher;
    }
  }

  if (urlParams.genre) {
    currentFilters.genre = urlParams.genre;
    if (genreFilter) {
      // Capitalize first letter to match select options
      const genreValue =
        urlParams.genre.charAt(0).toUpperCase() + urlParams.genre.slice(1);
      genreFilter.value = genreValue === "Scifi" ? "Sci-Fi" : genreValue;
      currentFilters.genre = genreFilter.value;
    }
  }
}

// Event Listeners
document.getElementById("publisher-filter").addEventListener("change", (e) => {
  currentFilters.publisher = e.target.value;
  displayComics();
});

document.getElementById("genre-filter").addEventListener("change", (e) => {
  currentFilters.genre = e.target.value;
  displayComics();
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  currentSort = e.target.value;
  displayComics();
});

document.getElementById("reset-filters").addEventListener("click", () => {
  currentFilters = {
    publisher: "",
    genre: "",
  };
  currentSort = "date";

  document.getElementById("publisher-filter").value = "";
  document.getElementById("genre-filter").value = "";
  document.getElementById("sort-select").value = "date";

  // Clear URL parameters
  window.history.pushState({}, "", window.location.pathname);

  displayComics();
});

// Initialize
initializeFilters();
displayComics();
updateCartCount();
