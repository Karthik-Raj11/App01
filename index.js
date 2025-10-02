document.addEventListener("DOMContentLoaded", function () {
  const loginEl = document.getElementById("loginFormId");
  const registerEl = document.getElementById("registerFormId");

  const userInputEl = document.getElementById("userId");
  const passwordInputEl = document.getElementById("passId");
  const ErrorEl = document.getElementById("error");

  const newUserInputEl = document.getElementById("newUsername");
  const newPassInputEl = document.getElementById("newPassword");
  const registerErrorEl = document.getElementById("registerError");

  const homeSectionEl = document.getElementById("homeSection");
  const loginSectionEl = document.getElementById("loginSection");
  const registerSectionEl = document.getElementById("registerSection");

  const logoutBtn = document.getElementById("logoutBtn");

  const RegisterEl = document.getElementById("Register");
  const loginClickEl = document.getElementById("loginClick");

  const productConEl = document.getElementById("product-container");
  const cartConEl = document.getElementById("cart");
  const categoryFilterEl = document.getElementById("categoryFilter");
  const searchInputEl = document.getElementById("searchInput");

  const products = [
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758980696/shopping_a8wetb.webp', name: 'Smartphone', price: 89999, category: 'Electronics' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984757/images_v0xbhj.jpg', name: 'Pizza', price: 349, category: 'Food' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758980938/images_khghvi.jpg', name: 'Laptop', price: 76999, category: 'Electronics' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758983384/images_jxwh4m.jpg', name: 'T-Shirt', price: 9999, category: 'Cloths' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758983769/download_hlrym2.jpg', name: 'Washing Machine', price: 23999, category: 'Electronics' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984938/images_j1sxex.jpg', name: 'Chapati', price: 25, category: 'Food' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758983909/download_hdz6dp.jpg', name: 'Washing Machine', price: 26999, category: 'Electronics' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758983441/images_cyzsm6.jpg', name: 'T-Shirt', price: 999, category: 'Cloths' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984659/download_lgayvs.jpg', name: 'Biryani', price: 380, category: 'Food' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758983572/images_hqc5l2.jpg', name: 'Shirts', price: 799, category: 'Cloths' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984291/download_rs3czp.jpg', name: 'Bluetooth speaker', price: 1099, category: 'Electronics' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758985054/images_bwsehv.jpg', name: 'Ladies Dress', price: 599, category: 'Cloths' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984484/images_fa9vbo.jpg', name: 'Jeans', price: 1399, category: 'Cloths' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984708/download_g0tnj4.jpg', name: 'Burger', price: 299, category: 'Food' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984757/images_v0xbhj.jpg', name: 'Pizza', price: 349, category: 'Food' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984800/download_k8dzay.jpg', name: 'Meals', price: 199, category: 'Food' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984866/download_seogbb.jpg', name: 'KFC', price: 369, category: 'Food' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984938/images_j1sxex.jpg', name: 'Chapati', price: 25, category: 'Food' },
    { img: 'https://res.cloudinary.com/da7rwngae/image/upload/v1758984659/download_lgayvs.jpg', name: 'Biryani', price: 380, category: 'Food' }
  ];

  let cart = [];

  // Switch to Register
  RegisterEl.addEventListener("click", () => {
    loginSectionEl.style.display = "none";
    registerSectionEl.style.display = "flex";
    ErrorEl.textContent = "";
  });

  // Switch to Login
  loginClickEl.addEventListener("click", () => {
    registerSectionEl.style.display = "none";
    loginSectionEl.style.display = "flex";
    registerErrorEl.textContent = "";
  });

  // Handle Registration
  registerEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const newUser = newUserInputEl.value.trim();
    const newPass = newPassInputEl.value.trim();

    if (newUser === "" || newPass === "") {
      registerErrorEl.textContent = "Username and Password cannot be empty.";
      return;
    }

    const userData = {
      username: newUser,
      password: newPass
    };
    localStorage.setItem("registeredUser", JSON.stringify(userData));

    alert("Registered successfully! Please log in.");

    // Switch to login
    registerSectionEl.style.display = "none";
    loginSectionEl.style.display = "flex";

    newUserInputEl.value = "";
    newPassInputEl.value = "";
  });

  // Handle Login
  loginEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const user = userInputEl.value.trim();
    const password = passwordInputEl.value.trim();

    const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (savedUser && user === savedUser.username && password === savedUser.password) {
      homeSectionEl.style.display = "block";
      loginSectionEl.style.display = "none";
      ErrorEl.textContent = "";
      userInputEl.value = "";
      passwordInputEl.value = "";
    } else {
      ErrorEl.textContent = "Invalid Username or Password";
    }
  });

  // Display Products
  function displayProducts() {
    const selectedCategory = categoryFilterEl.value;
    const searchTerm = searchInputEl.value.toLowerCase();

    productConEl.innerHTML = '';

    const filteredProducts = products.filter(product => {
      const matchCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchSearch = product.name.toLowerCase().includes(searchTerm);
      return matchCategory && matchSearch;
    });

    if (filteredProducts.length === 0) {
      productConEl.innerHTML = '<p>No products match your search.</p>';
      return;
    }

    filteredProducts.forEach((product) => {
      const div = document.createElement('div');
      div.className = 'product';

      div.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Price: $${product.price.toFixed(2)}</p>
        <button onclick="addToCart(${products.indexOf(product)})">Add to Cart</button>
      `;

      productConEl.appendChild(div);
    });
  }

  // Add to Cart
  window.addToCart = function (index) {
    const product = products[index];
    cart.push(product);
    updateCart();
  }

  // Remove from Cart
  window.removeFromCart = function (index) {
    cart.splice(index, 1);
    updateCart();
  }

  // Update Cart UI
  cartConEl.innerHTML = "No items in cart."
  function updateCart() {
    cartConEl.innerHTML = '';

    if (cart.length === 0) {
      cartConEl.innerHTML = '<p>No items in cart.</p>';
      return;
    }

    let total = 0;

    cart.forEach((item, i) => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'cart-item';

      itemDiv.innerHTML = `
        <span><strong>${item.name}</strong> - ₹${item.price.toFixed(2)}</span>
        <button class="remove-btn" onclick="removeFromCart(${i})">Remove</button>
      `;

      cartConEl.appendChild(itemDiv);
      total += item.price;
    });

    const totalDiv = document.createElement('div');
    totalDiv.style.marginTop = '10px';
    totalDiv.innerHTML = `<strong>Total: ₹${total.toFixed(2)}</strong>`;
    cartConEl.appendChild(totalDiv);
  }

  // Event listeners for filtering and searching
  categoryFilterEl.addEventListener('change', displayProducts);
  searchInputEl.addEventListener('input', displayProducts);

  displayProducts();
});
