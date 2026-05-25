const app = document.getElementById("app");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function router() {

  const hash = window.location.hash || "#home";

  switch (hash) {

    case "#products":
      renderProducts();
      break;

    case "#cart":
      renderCart();
      break;

    default:
      renderHome();
  }
}

function renderHome() {

  app.innerHTML = `
  
    <section class="hero">

      <h2>Welcome to ShopEasy</h2>

      <p>
        Explore trending products with a modern shopping experience.
      </p>

      <a href="#products">
        <button>Shop Now</button>
      </a>

    </section>
  `;
}

function renderProducts() {

  app.innerHTML = `

    <h2>Products</h2>

    <br>

    <div class="search-box">
      <input
        type="text"
        placeholder="Search products..."
        onkeyup="searchProducts(event)"
      >
    </div>

    <div class="products">

      ${products.map(product => `

        <div class="card">

          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >

          <div class="card-content">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
              Add to Cart
            </button>

          </div>

        </div>

      `).join("")}

    </div>
  `;
}

function searchProducts(event) {

  const value = event.target.value.toLowerCase();

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(value)
  );

  displayFilteredProducts(filteredProducts);
}

function displayFilteredProducts(filteredProducts) {

  const productsContainer = document.querySelector(".products");

  productsContainer.innerHTML = filteredProducts.map(product => `

    <div class="card">

      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="card-content">

        <h3>${product.name}</h3>

        <p>₹${product.price}</p>

        <button onclick="addToCart(${product.id})">
          Add to Cart
        </button>

      </div>

    </div>

  `).join("");
}

function addToCart(id) {

  const product = products.find(item => item.id === id);

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart");
}

function renderCart() {

  if (cart.length === 0) {

    app.innerHTML = `
      <h2>Your Cart is Empty</h2>
    `;

    return;
  }

  app.innerHTML = `

    <h2>Shopping Cart</h2>

    <br>

    ${cart.map((item, index) => `

      <div class="cart-item">

        <h3>${item.name}</h3>

        <p>₹${item.price}</p>

        <button onclick="removeItem(${index})">
          Remove
        </button>

      </div>

    `).join("")}

    <h3>
      Total: ₹${cart.reduce((total, item) => total + item.price, 0)}
    </h3>
  `;
}

function removeItem(index) {

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}

window.addEventListener("hashchange", router);

router();