import { getCart, getCartTotal, clearCart } from '../services/cart.js';
import { currentUser } from '../services/auth.js';

export async function renderCheckout() {
  const cart = getCart();
  const total = getCartTotal();

  return `
    <div class="bg-[#0f172a] min-h-screen py-12">
      <div class="max-w-6xl mx-auto px-6">
        <h1 class="text-5xl font-bold mb-4">Checkout</h1>
        <p class="text-zinc-400 mb-12">Almost there! Complete your order.</p>

        <div class="grid lg:grid-cols-12 gap-12">
          <!-- Shipping Form -->
          <div class="lg:col-span-7 bg-zinc-900 rounded-3xl p-10">
            <h2 class="text-2xl font-semibold mb-8">Shipping Information</h2>
            
            <div class="grid grid-cols-2 gap-6">
              <div class="col-span-2">
                <label class="block text-sm text-zinc-400 mb-2">Full Name</label>
                <input id="name" value="${currentUser ? currentUser.name : ''}" 
                       class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500">
              </div>
              <div>
                <label class="block text-sm text-zinc-400 mb-2">Email</label>
                <input id="email" value="${currentUser ? currentUser.email : ''}" 
                       class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500">
              </div>
              <div>
                <label class="block text-sm text-zinc-400 mb-2">Phone</label>
                <input id="phone" type="tel" class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500">
              </div>
              <div class="col-span-2">
                <label class="block text-sm text-zinc-400 mb-2">Address</label>
                <input id="address" class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500">
              </div>
              <div>
                <label class="block text-sm text-zinc-400 mb-2">City</label>
                <input id="city" class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500">
              </div>
              <div>
                <label class="block text-sm text-zinc-400 mb-2">ZIP Code</label>
                <input id="zip" class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500">
              </div>
            </div>

            <button id="place-order" 
                    class="mt-10 w-full bg-primary-500 hover:bg-primary-600 py-6 rounded-3xl text-xl font-semibold">
              Place Order • $${total}
            </button>
          </div>

          <!-- Order Summary -->
          <div class="lg:col-span-5">
            <div class="bg-zinc-900 rounded-3xl p-8 sticky top-8">
              <h3 class="font-semibold mb-6">Your Order</h3>
              <div class="space-y-6 max-h-96 overflow-auto">
                ${cart.map(item => `
                  <div class="flex gap-4">
                    <img src="${item.image}" class="w-16 h-16 object-cover rounded-2xl">
                    <div class="flex-1">
                      <div class="font-medium">${item.name}</div>
                      <div class="text-sm text-zinc-400">Qty: ${item.quantity}</div>
                    </div>
                    <div class="font-bold">$${(item.price * item.quantity)}</div>
                  </div>
                `).join('')}
              </div>

              <div class="border-t border-zinc-700 my-8"></div>

              <div class="flex justify-between text-lg">
                <span class="text-zinc-400">Total</span>
                <span class="font-bold">$${total}</span>
              </div>

              <div class="text-xs text-green-400 mt-2">Free shipping applied</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initCheckoutPage() {
  document.getElementById('place-order').addEventListener('click', () => {
    alert('🎉 Order placed successfully! Thank you for shopping with ForgeFit.');
    clearCart();
    window.location.hash = '#home';
  });
}