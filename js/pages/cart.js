import { getCart, removeFromCart, updateQuantity, getCartTotal, getCartCount } from '../services/cart.js';
import { isLoggedIn } from '../services/auth.js';

export async function renderCart() {
  const cartItems = getCart();
  const total = getCartTotal();

  if (cartItems.length === 0) {
    return `
      <div class="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <div class="text-center">
          <div class="text-8xl mb-6">🛒</div>
          <h2 class="text-4xl font-bold mb-4">Your cart is empty</h2>
          <p class="text-zinc-400 mb-8">Looks like you haven't added anything yet.</p>
          <a href="#products" class="bg-primary-500 hover:bg-primary-600 px-10 py-4 rounded-2xl font-semibold inline-block">Start Shopping</a>
        </div>
      </div>
    `;
  }

  return `
    <div class="bg-[#0f172a] min-h-screen py-12">
      <div class="max-w-7xl mx-auto px-6">
        <h1 class="text-5xl font-bold mb-10">Shopping Cart</h1>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-8 space-y-6" id="cart-items">
            ${cartItems.map(item => `
              <div class="flex gap-6 bg-zinc-900 rounded-3xl p-6" data-id="${item.id}">
                <img src="${item.image}" class="w-28 h-28 object-cover rounded-2xl">
                <div class="flex-1">
                  <div class="flex justify-between">
                    <h3 class="font-semibold text-lg">${item.name}</h3>
                    <button class="remove-btn text-red-500 hover:text-red-600 text-xl">×</button>
                  </div>
                  <p class="text-zinc-400 text-sm">$${item.price} each</p>
                  <div class="flex items-center justify-between mt-6">
                    <div class="flex items-center border border-zinc-700 rounded-2xl">
                      <button class="quantity-btn decrease px-4 py-2 text-xl">-</button>
                      <span class="quantity px-6 font-medium">${item.quantity}</span>
                      <button class="quantity-btn increase px-4 py-2 text-xl">+</button>
                    </div>
                    <div class="text-right">
                      <div class="text-2xl font-bold">$${(item.price * item.quantity).toFixed(0)}</div>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="lg:col-span-4">
            <div class="bg-zinc-900 rounded-3xl p-8 sticky top-8">
              <h3 class="font-semibold text-xl mb-6">Order Summary</h3>
              <div class="flex justify-between mb-4">
                <span class="text-zinc-400">Subtotal</span>
                <span class="font-medium">$${total}</span>
              </div>
              <div class="flex justify-between mb-4">
                <span class="text-zinc-400">Shipping</span>
                <span class="text-green-400">Free</span>
              </div>
              <div class="h-px bg-zinc-800 my-6"></div>
              <div class="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>$${total}</span>
              </div>
              <button id="proceed-checkout" class="mt-10 w-full bg-primary-500 hover:bg-primary-600 py-5 rounded-2xl font-semibold text-lg">
                Proceed to Checkout
              </button>
              <a href="#products" class="block text-center text-zinc-400 hover:text-white mt-6 text-sm">Continue Shopping</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initCartPage() {
  if (!isLoggedIn()) {
    window.location.hash = '#login';
    return;
  }

  // Quantity
  document.querySelectorAll('.quantity-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const itemEl = e.target.closest('[data-id]');
      const id = parseInt(itemEl.dataset.id);
      let qty = parseInt(itemEl.querySelector('.quantity').textContent);
      qty = btn.classList.contains('increase') ? qty + 1 : Math.max(1, qty - 1);
      updateQuantity(id, qty);
      renderCartPage();
    });
  });

  // Remove
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.closest('[data-id]').dataset.id);
      removeFromCart(id);
      renderCartPage();
    });
  });

  document.getElementById('proceed-checkout').addEventListener('click', () => {
    window.location.hash = '#checkout';
  });
}

// Re-render helper
function renderCartPage() {
  const main = document.getElementById('main-content');
  renderCart().then(html => {
    main.innerHTML = html;
    initCartPage();
  });
}