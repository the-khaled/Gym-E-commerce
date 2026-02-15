import { renderHome, initHome } from './pages/home.js';
import { renderLogin } from './pages/login.js';
import { renderRegister } from './pages/register.js';
import { renderProducts, initProductsPage } from './pages/products.js';
import { loadAuth, isLoggedIn, currentUser } from './services/auth.js';
import { loadCart } from './services/cart.js';
import { renderCart, initCartPage } from './pages/cart.js';
import { renderCheckout, initCheckoutPage } from './pages/checkout.js';
import { renderProductDetail, initProductDetail } from './pages/product-detail.js';

let currentPage = 'home';

// Load components
async function loadComponent(id, path) {
  const res = await fetch(path);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

// Render navbar
async function renderNavbar() {
  await loadComponent('navbar', 'html/components/navbar.html');

  const accountBtn = document.getElementById('account-btn');

  if (isLoggedIn()) {
    accountBtn.innerHTML = `
      <span class="text-sm font-medium">${currentUser.name.split(' ')[0]}</span>
      <i class="fa-solid fa-user text-xl"></i>
    `;
    accountBtn.onclick = () => alert(`Welcome, ${currentUser.name}!`);
  } else {
    accountBtn.onclick = () => window.location.hash = '#login';
  }

  document.getElementById('cart-btn').onclick = () => {
    window.location.hash = isLoggedIn() ? '#cart' : '#login';
  };
}

// Router (محدث ومنظف)
async function renderPage(page) {
  const main = document.getElementById('main-content');

if (page === 'home') {
  main.innerHTML = await renderHome();
  initHome();  // ← هذا السطر يملأ المنتجات
}
  else if (page === 'login') {
    if (isLoggedIn()) return window.location.hash = '#home';
    main.innerHTML = await renderLogin();
    initLoginForm();
  }
  else if (page === 'register') {
    if (isLoggedIn()) return window.location.hash = '#home';
    main.innerHTML = await renderRegister();
    initRegisterForm();
  }
  else if (page === 'products') {
    main.innerHTML = await renderProducts();
    initProductsPage();
  }
  else if (page === 'cart') {
    if (!isLoggedIn()) {
      window.location.hash = '#login';
      return;
    }
    main.innerHTML = await renderCart();
    initCartPage();
  }
  else if (page === 'checkout') {
    if (!isLoggedIn()) {
      window.location.hash = '#login';
      return;
    }
    main.innerHTML = await renderCheckout();
    initCheckoutPage();
  }
  else if (page.startsWith('product-')) {
    const id = page.split('-')[1];

    main.innerHTML = await renderProductDetail(id);
    initProductDetail(id);
  }
  else {
    main.innerHTML = `<div class="text-center py-32"><h2 class="text-4xl">404 - Page not found</h2></div>`;
  }
}

function initLoginForm() {
  const form = document.getElementById('login-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    import('./services/auth.js').then(({ login }) => {
      const result = login(email, password);
      if (result.success) {
        alert(`Welcome back, ${result.user.name}!`);
        window.location.hash = '#home';
      } else {
        alert(result.message);
      }
    });
  });
}

function initRegisterForm() {
  const form = document.getElementById('register-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    import('./services/auth.js').then(({ register }) => {
      const result = register(name, email, password);
      if (result.success) {
        alert(`Account created! Welcome ${name}`);
        window.location.hash = '#home';
      }
    });
  });
}

// Init
async function init() {
  loadAuth();
  loadCart();
  await renderNavbar();
  handleRoute();

  window.addEventListener('hashchange', () => {
    handleRoute();
    renderNavbar();
  });
}

function handleRoute() {
  const hash = window.location.hash.slice(1) || 'home';
  renderPage(hash);
}

init();