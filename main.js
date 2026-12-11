// ==========================================
// DINEMAP - RESTAURANT DISCOVERY WEBSITE
// ==========================================

// RESTAURANT DEMONSTRATION DATA

const restaurants = [
  {
    id: 1,
    name: "The Spice Pavilion",
    cuisine: "North Indian · Contemporary",
    categories: ["North Indian", "Fine Dining", "Budget Friendly"],
    rating: "4.8",
    price: "₹₹",
    area: "Park Street, Kolkata",
    tag: "Budget Friendly",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
    dishes: [
      ["Biryani", "Available"],
      ["Paneer Butter Masala", "Available"],
      ["Chicken Momos", "Unavailable"]
    ]
  },

  {
    id: 2,
    name: "Cafe Mocha & Co.",
    cuisine: "Cafe · Bakery",
    categories: ["Cafe", "Italian"],
    rating: "4.6",
    price: "₹₹",
    area: "Camac Street, Kolkata",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85",
    dishes: [
      ["Cappuccino", "Available"],
      ["Blueberry Cheesecake", "Available"],
      ["Truffle Pasta", "Available"]
    ]
  },

  {
    id: 3,
    name: "Coastal Dhaba",
    cuisine: "Seafood · South Indian",
    categories: ["South Indian", "Bengali"],
    rating: "4.8",
    price: "₹₹",
    area: "Ballygunge, Kolkata",
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85",
    dishes: [
      ["Fish Thali", "Available"],
      ["Prawn Malai Curry", "Available"],
      ["Chicken Momos", "Unavailable"]
    ]
  },

  {
    id: 4,
    name: "The Banyan Tree Bistro",
    cuisine: "Indian Fusion",
    categories: ["North Indian", "Fine Dining"],
    rating: "4.8",
    price: "₹₹₹",
    area: "Alipore, Kolkata",
    tag: "Recommended",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
    dishes: [
      ["Paneer Tikka", "Available"],
      ["Biryani", "Available"],
      ["Mushroom Galouti", "Available"]
    ]
  },

  {
    id: 5,
    name: "Flavours of Punjab",
    cuisine: "Authentic Punjabi",
    categories: ["North Indian", "Budget Friendly"],
    rating: "4.6",
    price: "₹",
    area: "Salt Lake, Kolkata",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85",
    dishes: [
      ["Chole Bhature", "Available"],
      ["Paneer Butter Masala", "Available"],
      ["Amritsari Kulcha", "Available"]
    ]
  },

  {
    id: 6,
    name: "Nirvana Rooftop",
    cuisine: "Global · Rooftop Lounge",
    categories: ["Rooftop", "Italian", "Fine Dining"],
    rating: "4.8",
    price: "₹₹₹",
    area: "New Town, Kolkata",
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=85",
    dishes: [
      ["Wood-fired Pizza", "Available"],
      ["Grilled Fish", "Available"],
      ["Tiramisu", "Available"]
    ]
  }
];


// ==========================================
// GLOBAL VARIABLES
// ==========================================

let activeCuisine = "All Cuisines";
let searchTerm = "";
let zoom = 1;

const grid = document.getElementById("restaurantGrid");
const empty = document.getElementById("emptyState");
const count = document.getElementById("resultsCount");


// ==========================================
// SAFE HTML TEXT
// ==========================================

const escapeHTML = (value) => {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
};


// ==========================================
// DISPLAY RESTAURANTS
// ==========================================

function render() {

  const items = restaurants.filter(restaurant => {

    const cuisineMatch =
      activeCuisine === "All Cuisines" ||
      restaurant.categories.includes(activeCuisine) ||
      restaurant.cuisine.toLowerCase().includes(
        activeCuisine.toLowerCase()
      );

    const searchData = [
      restaurant.name,
      restaurant.cuisine,
      restaurant.area,
      ...restaurant.categories,
      ...restaurant.dishes.map(dish => dish[0])
    ].join(" ").toLowerCase();

    return cuisineMatch &&
      (!searchTerm || searchData.includes(searchTerm));
  });


  grid.innerHTML = items.map(restaurant => `

    <article
      class="restaurant-card"
      tabindex="0"
      role="button"
      aria-label="View ${escapeHTML(restaurant.name)} details"
      data-id="${restaurant.id}"
    >

      <div class="card-image-wrap">

        <img
          class="card-image"
          src="${restaurant.image}"
          alt="${escapeHTML(restaurant.name)} dining"
          loading="lazy"
        >

        <span class="tag">
          ${escapeHTML(restaurant.tag)}
        </span>

      </div>


      <div class="card-body">

        <div class="card-title-row">

          <h3 class="card-title">
            ${escapeHTML(restaurant.name)}
          </h3>

          <span class="rating">
            ★ ${restaurant.rating}
          </span>

        </div>


        <p class="card-cuisine">
          ${escapeHTML(restaurant.cuisine)}
        </p>


        <div class="card-meta">

          <span>₹ ${restaurant.price}</span>

          <span>
            ⌖ ${escapeHTML(restaurant.area.split(",")[0])}
          </span>

          <span>● Demo listing</span>

        </div>


        <div class="availability">

          <i class="availability-dot"></i>

          <span>
            <b>
              ${restaurant.dishes.filter(
                dish => dish[1] === "Available"
              ).length} dishes available
            </b>
            · Sample menu
          </span>

        </div>

      </div>

    </article>

  `).join("");


  count.textContent =
    `${items.length} ${items.length === 1
      ? "place"
      : "handpicked places"}`;

  empty.hidden = items.length !== 0;
  grid.hidden = items.length === 0;
}


// ==========================================
// CUISINE FILTER
// ==========================================

function setCuisine(cuisine) {

  activeCuisine = cuisine;

  document.querySelectorAll(".filter-chip").forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.cuisine === cuisine
    );

  });

  render();
}


document.getElementById("cuisineFilters")
  .addEventListener("click", event => {

    const button = event.target.closest("[data-cuisine]");

    if (button) {
      setCuisine(button.dataset.cuisine);
    }

  });


// ==========================================
// RESTAURANT SEARCH
// ==========================================

document.getElementById("searchForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    searchTerm = document
      .getElementById("foodSearch")
      .value.trim().toLowerCase();

    const location = document
      .getElementById("locationSearch")
      .value.trim();

    render();

    document.getElementById("restaurants")
      .scrollIntoView({ behavior: "smooth" });

    if (location) {
      showToast(`Showing demo matches for ${location}`);
    }

  });


// ==========================================
// CLEAR SEARCH
// ==========================================

document.getElementById("clearSearch")
  .addEventListener("click", () => {

    searchTerm = "";

    document.getElementById("foodSearch").value = "";
    document.getElementById("locationSearch").value = "";

    setCuisine("All Cuisines");

  });


document.getElementById("resetResults")
  .addEventListener("click", () => {

    searchTerm = "";

    document.getElementById("foodSearch").value = "";

    setCuisine("All Cuisines");

  });


// ==========================================
// RESTAURANT DETAILS POPUP
// ==========================================

const detail = document.getElementById("detailDialog");


function openRestaurant(id) {

  const restaurant = restaurants.find(
    item => item.id === Number(id)
  );

  if (!restaurant) return;


  document.getElementById("dialogContent").innerHTML = `

    <img
      class="dialog-hero"
      src="${restaurant.image}"
      alt="${escapeHTML(restaurant.name)}"
    >

    <div class="dialog-body">

      <span class="mini-kicker">
        ${escapeHTML(restaurant.cuisine)}
      </span>

      <h2>${escapeHTML(restaurant.name)}</h2>

      <p>
        ★ ${restaurant.rating}
        · ${restaurant.price}
        · ${escapeHTML(restaurant.area)}
      </p>

      <p>Sample menu and dish availability</p>

      <div class="dish-list">

        ${restaurant.dishes.map(dish => `

          <div class="dish-row">

            <strong>${escapeHTML(dish[0])}</strong>

            <span class="dish-status ${
              dish[1] === "Available" ? "" : "off"
            }">

              ${
                dish[1] === "Available"
                  ? "✓ Available"
                  : "Currently unavailable"
              }

            </span>

          </div>

        `).join("")}

      </div>

      <p class="demo-note">
        This is demonstration content.
        Menu and availability are not live.
      </p>

    </div>

  `;

  detail.showModal();

  selectMarker(restaurant.id);
}


// RESTAURANT CARD CLICK

grid.addEventListener("click", event => {

  const card = event.target.closest("[data-id]");

  if (card) {
    openRestaurant(card.dataset.id);
  }

});


// KEYBOARD ACCESSIBILITY

grid.addEventListener("keydown", event => {

  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches("[data-id]")
  ) {

    event.preventDefault();

    openRestaurant(event.target.dataset.id);

  }

});


// ==========================================
// CLOSE POPUPS
// ==========================================

document.querySelectorAll("[data-close]")
  .forEach(button => {

    button.addEventListener("click", () => {

      button.closest("dialog").close();

    });

  });


// ==========================================
// SIGN IN AND SIGN UP
// ==========================================

document.querySelectorAll("[data-auth]")
  .forEach(button => {

    button.addEventListener("click", () => {

      document.getElementById("authTitle").textContent =
        button.dataset.auth === "signup"
          ? "Get started with DineMap"
          : "Welcome back";

      document.getElementById("authDialog").showModal();

    });

  });


document.getElementById("authForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    document.getElementById("authDialog").close();

    showToast(
      "Demo only — sign-in is not connected yet."
    );

  });


// ==========================================
// MOBILE NAVIGATION
// ==========================================

document.getElementById("menuToggle")
  .addEventListener("click", () => {

    const links = document.getElementById("navLinks");

    const isOpen = links.classList.toggle("open");

    document.getElementById("menuToggle")
      .setAttribute("aria-expanded", isOpen);

  });


document.querySelectorAll(".nav-links a")
  .forEach(link => {

    link.addEventListener("click", () => {

      document.getElementById("navLinks")
        .classList.remove("open");

      document.getElementById("menuToggle")
        .setAttribute("aria-expanded", "false");

    });

  });


// ==========================================
// TOAST NOTIFICATION
// ==========================================

function showToast(message) {

  const toast = document.getElementById("toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2800);

}


// ==========================================
// CURRENT LOCATION
// ==========================================

document.getElementById("locateBtn")
  .addEventListener("click", () => {

    if (!navigator.geolocation) {

      showToast("Location is not available in this browser.");

      return;
    }

    showToast("Requesting location permission…");

    navigator.geolocation.getCurrentPosition(

      position => {

        document.getElementById("locationSearch").value =
          `${position.coords.latitude.toFixed(3)}, ${
            position.coords.longitude.toFixed(3)
          }`;

        showToast(
          "Location added. Search to see demo listings."
        );

      },

      () => {

        showToast(
          "Location permission was not granted."
        );

      },

      { timeout: 8000 }

    );

  });


// ==========================================
// INTERACTIVE MAP
// ==========================================

const markerPositions = {

  1: [35, 50],
  2: [57, 29],
  3: [78, 56],
  4: [26, 26],
  5: [44, 76],
  6: [69, 78]

};


// CREATE RESTAURANT MARKERS

function addMarkers() {

  const canvas = document.getElementById("mapCanvas");

  restaurants.forEach(restaurant => {

    const [x, y] = markerPositions[restaurant.id];

    const marker = document.createElement("button");

    marker.className = "map-marker";

    marker.style.left = x + "%";
    marker.style.top = y + "%";

    marker.setAttribute(
      "aria-label",
      restaurant.name
    );

    marker.innerHTML = "<span>•</span>";

    marker.dataset.id = restaurant.id;

    marker.addEventListener("click", () => {

      selectMarker(restaurant.id);

    });

    canvas.appendChild(marker);

  });

  selectMarker(1);

}


// SELECT MAP MARKER

function selectMarker(id) {

  const restaurant = restaurants.find(
    item => item.id === Number(id)
  );

  if (!restaurant) return;


  document.querySelectorAll(".map-marker")
    .forEach(marker => {

      marker.classList.toggle(
        "selected",
        Number(marker.dataset.id) === restaurant.id
      );

    });


  document.getElementById("popupImage").src =
    restaurant.image;

  document.getElementById("popupImage").alt =
    restaurant.name;

  document.getElementById("popupName").textContent =
    restaurant.name;

  document.getElementById("popupInfo").textContent =
    `★ ${restaurant.rating} · ${
      restaurant.dishes.filter(
        dish => dish[1] === "Available"
      ).length
    } dishes available`;


  const popup = document.getElementById("mapPopup");

  popup.onclick = () => openRestaurant(restaurant.id);

  popup.style.cursor = "pointer";

}


// MAP ZOOM IN

document.getElementById("zoomIn")
  .addEventListener("click", () => {

    zoom = Math.min(1.35, zoom + 0.1);

    document.querySelector(".map-art").style.transform =
      `scale(${zoom})`;

  });


// MAP ZOOM OUT

document.getElementById("zoomOut")
  .addEventListener("click", () => {

    zoom = Math.max(0.9, zoom - 0.1);

    document.querySelector(".map-art").style.transform =
      `scale(${zoom})`;

  });


// OPEN MAP BUTTON

document.getElementById("openMap")
  .addEventListener("click", () => {

    showToast(
      "Interactive demo map: select a green pin to preview a restaurant."
    );

  });


// ==========================================
// ADDITIONAL FEATURES
// ==========================================

document.querySelectorAll("[data-feature]")
  .forEach(button => {

    button.addEventListener("click", () => {

      showToast(
        `${button.dataset.feature} is coming soon.`
      );

    });

  });


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

addMarkers();

render();