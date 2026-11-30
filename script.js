const products = [
  {
    id: 1,
    name: "Classic Brown Coat",
    category: "Coat",
    price: 75,
    image: "photo_2026-11-18_13-17-00.jpg"
  },
  {
    id: 2,
    name: "Winter Dresses",
    category: "Dresses",
    price: 49,
    image: "photo_2026-11-18_15-05-22.jpg"
  },
  {
    id: 3,
    name: " Jacket",
    category: "Jackets",
    price: 65,
    image: "photo_2026-11-18_13-20-33.jpg"
  },
  {
    id: 4,
    name: "Cute Scarf ",
    category: "Scarf",
    price: 25,
    image: "pphoto_2026-11-18_14-58-47.jpg"
  },
  {
    id: 5,
    name: " Gloves for warmth",
    category: "Gloves",
    price: 30,
    image: "photo_2026-11-18_14-46-30.jpg"
  },
  {
    id: 6,
    name: "Elegant Evening Dress",
    category: "Dresses",
    price: 45,
    image: "photo_2026-11-18_14-53-57.jpg"
  },
  {
    id: 7,
    name: "Classic Brown Jacket",
    category: "Jackets",
    price: 89,
    image: "photo_2026-11-18_14-58-34.jpg"
  },
  {
    id: 8,
    name: "Winter-Boots",
    category: "Boots",
    price: 25,
    image: "photo_2026-11-18_13-21-54.jpg"
  }
];

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-button");
const categoryCards = document.querySelectorAll(".category-card");
const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const cartMessage = document.getElementById("cartMessage");

let cart = [];
let selectedCategory = "All";

function displayProducts(category) {
  selectedCategory = category;
  productGrid.innerHTML = "";

  let filteredProducts = products;

  if (category !== "All") {
    filteredProducts = products.filter(function(product) {
      return product.category === category;
    });
  }

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = '<p class="empty-message">No products found.</p>';
    return;
  }

  filteredProducts.forEach(function(product) {
    const productCard = document.createElement("article");
    productCard.className = "product-card";

    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <button class="add-button" data-id="${product.id}">Add to Cart</button>
      </div>
    `;

    productGrid.appendChild(productCard);
  });
}

function addToCart(productId) {
  const selectedProduct = products.find(function(product) {
    return product.id === productId;
  });

  cart.push(selectedProduct);
  cartCount.textContent = cart.length;
  showCartMessage(selectedProduct.name + " added to cart");
}

function showCartMessage(message) {
  cartMessage.textContent = message;
  cartMessage.classList.add("show");

  setTimeout(function() {
    cartMessage.classList.remove("show");
  }, 1800);
}

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    filterButtons.forEach(function(item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    displayProducts(button.dataset.category);
  });
});

categoryCards.forEach(function(card) {
  card.addEventListener("click", function() {
    const category = card.dataset.category;

    filterButtons.forEach(function(button) {
      button.classList.toggle("active", button.dataset.category === category);
    });

    displayProducts(category);
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
});

productGrid.addEventListener("click", function(event) {
  if (event.target.classList.contains("add-button")) {
    const productId = Number(event.target.dataset.id);
    addToCart(productId);
  }
});

cartButton.addEventListener("click", function() {
  if (cart.length === 0) {
    showCartMessage("Your cart is empty.");
    return;
  }

  const total = cart.reduce(function(sum, product) {
    return sum + product.price;
  }, 0);

  showCartMessage("Items: " + cart.length + " | Total: $" + total.toFixed(2));
});

displayProducts("All");
