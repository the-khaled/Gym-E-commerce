let cart = [];

export function loadCart() {
  const saved = localStorage.getItem('forgefit_cart');
  if (saved) cart = JSON.parse(saved);
  return cart;
}

export function saveCart() {
  localStorage.setItem('forgefit_cart', JSON.stringify(cart));
}

export function addToCart(product, quantity = 1) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  saveCart();
  return cart;
}

export function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

export function updateQuantity(id, quantity) {
  const item = cart.find(item => item.id === id);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart();
  }
}

export function getCart() {
  return cart;
}

export function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

export function clearCart() {
  cart = [];
  saveCart();
}