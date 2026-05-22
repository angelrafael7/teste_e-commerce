const products = [
  {
    id: "s25",
    title: "Celular Galaxy S25+ 5G, 512GB, 12GB RAM, azul marinho",
    category: "eletronicos",
    price: 4499.9,
    oldPrice: 4999.9,
    rating: 4.8,
    badge: "10% off",
    image: "https://m.media-amazon.com/images/I/61t-8i2QAoL._AC_SY290_.jpg",
  },
  {
    id: "tv-tcl",
    title: "Smart TV TCL 55 polegadas QLED Mini LED 4K, Google TV",
    category: "eletronicos",
    price: 2799.0,
    oldPrice: 3499.0,
    rating: 4.7,
    badge: "20% off",
    image: "https://m.media-amazon.com/images/I/71gyasP+iPL._AC_SY290_.jpg",
  },
  {
    id: "fone-jbl",
    title: "Headphone JBL Tune 520BT sem fio, preto",
    category: "eletronicos",
    price: 219.9,
    oldPrice: 299.9,
    rating: 4.6,
    badge: "Oferta",
    image: "https://m.media-amazon.com/images/I/51olNZRjn+L._AC_SY200_.jpg",
  },
  {
    id: "roku",
    title: "Roku Streaming Stick HD 2025 com controle por voz",
    category: "eletronicos",
    price: 249.0,
    oldPrice: 329.0,
    rating: 4.5,
    badge: "Novo",
    image: "https://m.media-amazon.com/images/I/71NIAAVDxML._AC_SY200_.jpg",
  },
  {
    id: "finish",
    title: "Finish detergente para lava louças em pó, limpeza profunda, 1kg",
    category: "casa",
    price: 31.9,
    oldPrice: 42.9,
    rating: 4.8,
    badge: "25% off",
    image: "https://m.media-amazon.com/images/I/71cHvPHeE7L._AC_SY200_.jpg",
  },
  {
    id: "mop",
    title: "Mop giratório Flash Limp Fit com balde de 8 litros",
    category: "casa",
    price: 89.9,
    oldPrice: 119.9,
    rating: 4.4,
    badge: "Casa",
    image: "https://m.media-amazon.com/images/I/71z-3rqPaUL._AC_SY200_.jpg",
  },
  {
    id: "aspirador",
    title: "Aspirador vertical Electrolux Powerspeed Ultra 2 em 1",
    category: "casa",
    price: 249.9,
    oldPrice: 329.9,
    rating: 4.6,
    badge: "Frete grátis",
    image: "https://m.media-amazon.com/images/I/31RDw6Caq9L._AC_SY200_.jpg",
  },
  {
    id: "livro",
    title: "Chega de ser empresidiário: livro sobre crescimento de empresas",
    category: "livros",
    price: 32.59,
    oldPrice: 59.9,
    rating: 4.7,
    badge: "45% off",
    image: "https://m.media-amazon.com/images/I/81WieF9jQhL._AC_PT0_BL0_SX312_SY426_.jpg",
  },
  {
    id: "travesseiro",
    title: "Kit 2 travesseiros toque de pluma premium, 50x70cm",
    category: "casa",
    price: 69.9,
    oldPrice: 94.9,
    rating: 4.3,
    badge: "Conforto",
    image: "https://m.media-amazon.com/images/I/61kdwMwQJ2L._AC_SY200_.jpg",
  },
  {
    id: "smartwatch",
    title: "Smartwatch com tela tátil, Alexa, notificações e IP68",
    category: "eletronicos",
    price: 139.9,
    oldPrice: 199.9,
    rating: 4.2,
    badge: "30% off",
    image: "https://m.media-amazon.com/images/I/61jq8y1sVZL._AC_SY200_.jpg",
  },
  {
    id: "beleza-kit",
    title: "Kit beleza diário com cuidado facial, cabelo e nécessaire",
    category: "beleza",
    price: 84.9,
    oldPrice: 119.9,
    rating: 4.5,
    badge: "Beleza",
    image: "https://m.media-amazon.com/images/I/51o-AcAQWgL._AC_SY200_.jpg",
  },
  {
    id: "lampada",
    title: "Lâmpada inteligente RGB Wi-Fi compatível com assistentes",
    category: "casa",
    price: 42.9,
    oldPrice: 59.9,
    rating: 4.6,
    badge: "Smart home",
    image: "https://m.media-amazon.com/images/I/61i1yPAlVLL._AC_SY200_.jpg",
  },
];

const GOOGLE_CLIENT_ID = "554479063439-662o94fr1fe1onnsrh1uicdcnfkjr4a8.apps.googleusercontent.com";
const AUTH_STORAGE_KEY = "fafa:auth:user";
const ANON_CART_KEY = "fafa:cart:anon";

const cart = new Map();
let authUser = readStoredUser();
let activeFilter = "todos";
let searchTerm = "";
let activeHero = 0;

const formatMoney = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

const productGrid = document.querySelector("#product-grid");
const bestRow = document.querySelector("#best-row");
const cartDrawer = document.querySelector("#cart-drawer");
const authDrawer = document.querySelector("#auth-drawer");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const accountLabel = document.querySelector("#account-label");
const accountName = document.querySelector("#account-name");
const authUserBox = document.querySelector("#auth-user");
const googleLoginStatus = document.querySelector("#google-login-status");
const logoutButton = document.querySelector("#logout-button");

function getCartKey() {
  return authUser ? `fafa:cart:${authUser.sub}` : ANON_CART_KEY;
}

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

function saveUser(user) {
  const previousCart = Array.from(cart.entries()).map(([productId, item]) => ({
    productId,
    quantity: item.quantity,
  }));

  authUser = user;
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
  loadCart();

  if (user && previousCart.length) {
    previousCart.forEach(({ productId, quantity }) => {
      const product = products.find((item) => item.id === productId);
      if (!product) return;
      const current = cart.get(productId);
      cart.set(productId, {
        product,
        quantity: (current?.quantity || 0) + quantity,
      });
    });
    saveCart();
  }

  renderAuth();
  renderCart();
}

function loadCart() {
  cart.clear();
  try {
    const storedCart = JSON.parse(localStorage.getItem(getCartKey())) || {};
    Object.entries(storedCart).forEach(([productId, quantity]) => {
      const product = products.find((item) => item.id === productId);
      if (product && Number(quantity) > 0) {
        cart.set(productId, { product, quantity: Number(quantity) });
      }
    });
  } catch {
    cart.clear();
  }
}

function saveCart() {
  const cartObject = {};
  cart.forEach((item, productId) => {
    cartObject[productId] = item.quantity;
  });
  localStorage.setItem(getCartKey(), JSON.stringify(cartObject));
}

function parseGoogleCredential(credential) {
  const payload = credential.split(".")[1];
  const normalizedPayload = payload.replace(/-/g, "+").replace(/_/g, "/");
  const json = decodeURIComponent(
    atob(normalizedPayload)
      .split("")
      .map((char) => `%${`00${char.charCodeAt(0).toString(16)}`.slice(-2)}`)
      .join(""),
  );
  const profile = JSON.parse(json);
  return {
    sub: profile.sub,
    name: profile.name,
    email: profile.email,
    picture: profile.picture,
  };
}

function handleGoogleCredential(response) {
  if (!response?.credential) return;
  saveUser(parseGoogleCredential(response.credential));
  authDrawer.classList.remove("is-open");
  authDrawer.setAttribute("aria-hidden", "true");
}

function hasGoogleClientId() {
  return GOOGLE_CLIENT_ID.includes(".apps.googleusercontent.com") && !GOOGLE_CLIENT_ID.startsWith("COLOQUE_");
}

function initGoogleLogin() {
  if (!window.google?.accounts?.id) {
    googleLoginStatus.textContent = "O Google Identity Services ainda não carregou. Recarregue a página se o botão não aparecer.";
    return;
  }

  if (!hasGoogleClientId()) {
    googleLoginStatus.innerHTML =
      "Para ativar o login Google real, troque <strong>GOOGLE_CLIENT_ID</strong> em <strong>script.js</strong> pelo Client ID do seu projeto Google Cloud.";
    return;
  }

  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleGoogleCredential,
    auto_select: false,
  });

  window.google.accounts.id.renderButton(document.querySelector("#google-login-button"), {
    theme: "outline",
    size: "large",
    type: "standard",
    shape: "pill",
    text: "signin_with",
    locale: "pt_BR",
    width: 360,
  });

  googleLoginStatus.textContent = "Entre com sua conta Google para salvar seu carrinho nesta loja.";
}

function renderAuth() {
  if (authUser) {
    accountLabel.textContent = `Olá, ${authUser.name.split(" ")[0]}`;
    accountName.textContent = "Minha conta";
    authUserBox.innerHTML = `
      <img src="${authUser.picture}" alt="" />
      <div>
        <strong>${authUser.name}</strong>
        <span>${authUser.email}</span>
      </div>
    `;
    googleLoginStatus.textContent = "Sua sessão está salva neste navegador. O carrinho fica separado para esta conta.";
    logoutButton.classList.add("is-visible");
  } else {
    accountLabel.textContent = "Olá, entre";
    accountName.textContent = "Conta e listas";
    authUserBox.innerHTML = "";
    logoutButton.classList.remove("is-visible");
  }
}

function productTemplate(product) {
  return `
    <article class="product-card" data-category="${product.category}">
      <div class="media">
        <img src="${product.image}" alt="${product.title}" loading="lazy" />
      </div>
      <div class="body">
        <div class="badge-line">
          <span class="deal-badge">${product.badge}</span>
          <span class="shipping-badge">Prime fafa</span>
        </div>
        <h3>${product.title}</h3>
        <div class="rating" aria-label="Avaliação ${product.rating} de 5">★ ${product.rating} · em estoque</div>
        <div class="price">${formatMoney(product.price)} <small>${formatMoney(product.oldPrice)}</small></div>
        <button type="button" data-add="${product.id}">Adicionar ao carrinho</button>
      </div>
    </article>
  `;
}

function getVisibleProducts() {
  return products.filter((product) => {
    const categoryMatches = activeFilter === "todos" || product.category === activeFilter;
    const selectedCategory = document.querySelector("#category-select").value;
    const selectMatches = selectedCategory === "todos" || product.category === selectedCategory;
    const searchMatches = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatches && selectMatches && searchMatches;
  });
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();
  productGrid.innerHTML =
    visibleProducts.map(productTemplate).join("") ||
    `<p class="empty-cart">Nenhum produto encontrado. Tente outra busca ou categoria.</p>`;

  bestRow.innerHTML = products
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8)
    .map(productTemplate)
    .join("");
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const current = cart.get(productId);
  cart.set(productId, {
    product,
    quantity: current ? current.quantity + 1 : 1,
  });
  saveCart();
  renderCart();
}

function changeQuantity(productId, delta) {
  const current = cart.get(productId);
  if (!current) return;
  const nextQuantity = current.quantity + delta;
  if (nextQuantity <= 0) {
    cart.delete(productId);
  } else {
    cart.set(productId, { ...current, quantity: nextQuantity });
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const entries = Array.from(cart.values());
  const totalQuantity = entries.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatMoney(totalPrice);

  cartItems.innerHTML = entries.length
    ? entries
        .map(
          ({ product, quantity }) => `
        <article class="cart-item">
          <img src="${product.image}" alt="${product.title}" />
          <div>
            <h3>${product.title}</h3>
            <p>${formatMoney(product.price)}</p>
          </div>
          <div class="quantity-control" aria-label="Quantidade de ${product.title}">
            <button type="button" data-qty="${product.id}" data-delta="-1">−</button>
            <span>${quantity}</span>
            <button type="button" data-qty="${product.id}" data-delta="1">+</button>
          </div>
        </article>
      `,
        )
        .join("")
    : `<p class="empty-cart">Seu carrinho está vazio. Adicione uma oferta da vitrine para começar.</p>`;
}

function showHero(index) {
  const slides = document.querySelectorAll(".hero-slide");
  activeHero = (index + slides.length) % slides.length;
  slides.forEach((slide, currentIndex) => {
    slide.classList.toggle("is-active", currentIndex === activeHero);
  });
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add);
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  const quantityButton = event.target.closest("[data-qty]");
  if (quantityButton) {
    changeQuantity(quantityButton.dataset.qty, Number(quantityButton.dataset.delta));
  }
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  searchTerm = document.querySelector("#search-input").value.trim();
  renderProducts();
  document.querySelector("#ofertas").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#search-input").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim();
  renderProducts();
});

document.querySelector("#category-select").addEventListener("change", renderProducts);

document.querySelector("#filter-chips").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll("#filter-chips button").forEach((chip) => {
    chip.classList.toggle("is-active", chip === button);
  });
  renderProducts();
});

document.querySelector("#open-cart").addEventListener("click", () => {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
});

function openAuth() {
  authDrawer.classList.add("is-open");
  authDrawer.setAttribute("aria-hidden", "false");
  initGoogleLogin();
}

document.querySelector("#account-button").addEventListener("click", openAuth);
document.querySelector("#signin-card-button").addEventListener("click", openAuth);

document.querySelector("#close-cart").addEventListener("click", () => {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
});

document.querySelector("#close-auth").addEventListener("click", () => {
  authDrawer.classList.remove("is-open");
  authDrawer.setAttribute("aria-hidden", "true");
});

logoutButton.addEventListener("click", () => {
  saveUser(null);
  if (window.google?.accounts?.id) {
    window.google.accounts.id.disableAutoSelect();
  }
});

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }
});

authDrawer.addEventListener("click", (event) => {
  if (event.target === authDrawer) {
    authDrawer.classList.remove("is-open");
    authDrawer.setAttribute("aria-hidden", "true");
  }
});

document.querySelector("#prev-hero").addEventListener("click", () => showHero(activeHero - 1));
document.querySelector("#next-hero").addEventListener("click", () => showHero(activeHero + 1));

document.querySelectorAll(".scroll-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(`#${button.dataset.target}`);
    target.scrollBy({ left: Number(button.dataset.direction) * 440, behavior: "smooth" });
  });
});

document.querySelector("#back-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

setInterval(() => showHero(activeHero + 1), 5200);

loadCart();
renderProducts();
renderAuth();
renderCart();

window.addEventListener("load", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
  initGoogleLogin();
});
