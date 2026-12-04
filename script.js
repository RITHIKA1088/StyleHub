const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    price: 499,
    category: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Casual Jacket",
    price: 1299,
    category: "Jackets",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Summer Dress",
    price: 999,
    category: "Dresses",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "Denim Jeans",
    price: 899,
    category: "Jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    name: "Stylish Handbag",
    price: 799,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    name: "White Sneakers",
    price: 1499,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
  }
];

let cart = [];

const productGrid = document.getElementById("productGrid");

function displayProducts(list) {
  productGrid.innerHTML = list.map(product => `
    <div class="productCard">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  document.getElementById("cartCount").textContent = cart.length;

  document.getElementById("cartItems").innerHTML =
    cart.length === 0
      ? "Your cart is empty."
      : cart.map((item, index) => `
          <div class="cartItem">
            ${item.name} - ₹${item.price}
            <button onclick="removeFromCart(${index})">
              Remove
            </button>
          </div>
        `).join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cartTotal").textContent = total;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
function filterProducts() {

  const query = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const price = priceFilter.value;

  const filteredProducts = products.filter(product => {

    const matchesSearch =
      product.name.toLowerCase().includes(query);

    const matchesCategory =
      category === "all" || product.category === category;

    let matchesPrice = true;

    if (price === "500") {
      matchesPrice = product.price < 500;
    }
    else if (price === "500-1000") {
      matchesPrice = product.price >= 500 && product.price <= 1000;
    }
    else if (price === "1000") {
      matchesPrice = product.price > 1000;
    }

    return matchesSearch && matchesCategory && matchesPrice;
  });

  displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

priceFilter.addEventListener("change", filterProducts);

filterProducts();

document.getElementById("cartButton").addEventListener("click", () => {
  document.getElementById("cart").scrollIntoView({
    behavior: "smooth"
  });
});

let registeredUser = null;


document.getElementById("registerForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  registeredUser = {
    name: name,
    email: email,
    password: password
  };

  alert("Registration Successful! You can now Login.");

  document.getElementById("registerForm").reset();
});

document.getElementById("loginForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (
    registeredUser !== null &&
    registeredUser.email === email &&
    registeredUser.password === password
  ) {

    alert("Welcome " + registeredUser.name + "! Login Successful.");

    document.getElementById("userStatus").textContent =
      "Welcome, " + registeredUser.name;

    document.getElementById("logoutButton").style.display = "inline-block";

    document.getElementById("loginForm").reset();

  } else {

    alert("Invalid Email or Password. Please Register First.");

  }

});
document.getElementById("logoutButton").addEventListener("click", function() {

  alert("You have been logged out!");

  document.getElementById("userStatus").textContent = "";

  document.getElementById("logoutButton").style.display = "none";

  registeredUser = null;

  document.getElementById("loginForm").reset();

  document.getElementById("registerForm").reset();

});

document.getElementById("checkoutButton").addEventListener("click", function() {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add products.");
    return;
  }

  document.getElementById("checkout").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("checkoutForm").addEventListener("submit", function(event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty! Please add products.");
    return;
  }

  const name = document.getElementById("customerName").value;
  const paymentMethod = document.getElementById("paymentMethod").value;

  if (paymentMethod === "") {
    alert("Please select a payment method.");
    return;
  }

  if (paymentMethod === "paypal-demo") {
    alert("Demo Payment Successful! No real money was charged.");
  } else {
    alert("Cash on Delivery selected!");
  }

  alert("Thank you " + name + "! Your Order Placed Successfully.");

  cart = [];
  updateCart();

  document.getElementById("checkoutForm").reset();
});

let reviews = [];

document.getElementById("reviewForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("reviewName").value;
  const rating = document.getElementById("reviewRating").value;
  const review = document.getElementById("reviewText").value;

  reviews.push({
    name: name,
    rating: rating,
    review: review
  });

  document.getElementById("reviewList").innerHTML =
    reviews.map(item => `
      <div class="reviewCard">
        <h3>${item.name}</h3>
        <p>${"★".repeat(Number(item.rating))}</p>
        <p>${item.review}</p>
      </div>
    `).join("");

  alert("Thank you! Your review submitted successfully.");

  document.getElementById("reviewForm").reset();
});
