import { getProductById } from '../services/products.js';
import { addToCart } from '../services/cart.js';

let selectedSize = null;
let selectedColor = null;
let quantity = 1;
let currentIndex = 0;
let autoSlideInterval = null;

export async function renderProductDetail(id) {
  const product = getProductById(parseInt(id));
  if (!product) return `<div class="text-center py-40 text-3xl">Product not found</div>`;

  return `
    <div class="bg-[#0f172a] min-h-screen py-12">
      <div class="max-w-7xl mx-auto px-6">
        <a href="#products" class="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 mb-10">
          ← Back to Shop
        </a>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <!-- Images Section -->
          <div>
            <div id="main-image-container" class="relative overflow-hidden rounded-3xl bg-zinc-900 group">
              <img id="main-image" 
                   src="${product.images[0]}" 
                   class="w-full aspect-square object-cover transition-all duration-700 group-hover:scale-105">
            </div>
            
            <!-- Thumbnails -->
            <div class="flex gap-4 mt-8" id="thumbnails">
              ${product.images.map((img, i) => `
                <img src="${img}" 
                     data-index="${i}"
                     class="thumbnail w-24 h-24 object-cover rounded-2xl cursor-pointer border-2 border-transparent hover:border-primary-500 transition-all ${i === 0 ? 'border-primary-500' : ''}">
              `).join('')}
            </div>
          </div>

          <!-- Product Info -->
          <div>
            <h1 class="text-4xl font-bold tracking-tight">${product.name}</h1>
            <p class="text-4xl font-bold text-primary-500 mt-4">$${product.price}</p>
            <p class="text-zinc-400 mt-6 leading-relaxed">${product.description}</p>

            <!-- Color -->
            <div class="mt-10">
              <p class="text-sm text-zinc-400 mb-4">Color</p>
              <div class="flex gap-4" id="color-options">
                ${product.colors.map(color => `
                  <div data-color="${color}" 
                       class="color-swatch w-12 h-12 rounded-2xl cursor-pointer border-2 border-transparent hover:scale-110 transition-all ${color.toLowerCase() === 'black' ? 'bg-black' : `bg-${color.toLowerCase()}-500`}"></div>
                `).join('')}
              </div>
            </div>

            <!-- Size -->
            <div class="mt-10">
              <p class="text-sm text-zinc-400 mb-4">Size</p>
              <div class="flex gap-3" id="size-options">
                ${product.sizes.map(size => `
                  <button data-size="${size}" 
                          class="size-option px-8 py-4 border border-zinc-700 rounded-2xl hover:bg-zinc-800 transition-all text-sm font-medium">
                    ${size}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Quantity -->
            <div class="mt-10 mb-6 flex items-center gap-6">
              <p class="text-sm text-zinc-400">Quantity</p>
              <div class="flex items-center bg-zinc-900 rounded-3xl">
                <button id="qty-minus" class="px-6 py-4 text-2xl hover:bg-zinc-800 rounded-l-3xl">-</button>
                <span id="qty-display" class="px-10 font-semibold text-lg">${quantity}</span>
                <button id="qty-plus" class="px-6 py-4 text-2xl hover:bg-zinc-800 rounded-r-3xl">+</button>
              </div>
            </div>

            <!-- Add to Cart -->
            <button id="add-to-cart-btn"
                      class="px-10 py-5 bg-primary-500 hover:bg-primary-600 rounded-3xl text-xl font-semibold transition-all flex items-center justify-center gap-3">
              <i class="fa-solid fa-cart-plus"></i>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initProductDetail(id) {
  const product = getProductById(parseInt(id));
  currentIndex = 0;

  const mainImage = document.getElementById('main-image');
  const thumbnails = document.querySelectorAll('.thumbnail');

  // ==================== AUTO SLIDE ====================
  function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % product.images.length;
      mainImage.src = product.images[currentIndex];
      updateActiveThumbnail();
    }, 2500); // كل 2.5 ثانية (تقدر تغيره)
  }

  function stopAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
  }

  function updateActiveThumbnail() {
    thumbnails.forEach((thumb, i) => {
      thumb.classList.toggle('border-primary-500', i === currentIndex);
    });
  }

  // Hover on thumbnail → change image + pause auto
  thumbnails.forEach(thumb => {
    thumb.addEventListener('mouseover', () => {
      stopAutoSlide();
      currentIndex = parseInt(thumb.dataset.index);
      mainImage.src = product.images[currentIndex];
      updateActiveThumbnail();
    });

    thumb.addEventListener('mouseleave', () => {
      startAutoSlide();
    });
  });

  // Hover on main image → pause auto
  document.getElementById('main-image-container').addEventListener('mouseover', stopAutoSlide);
  document.getElementById('main-image-container').addEventListener('mouseleave', startAutoSlide);

  // Start auto slide when page loads
  startAutoSlide();

  // ==================== Size & Color & Quantity ====================
  document.querySelectorAll('.size-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-option').forEach(b => b.classList.remove('bg-primary-500', 'border-primary-500'));
      btn.classList.add('bg-primary-500', 'border-primary-500');
      selectedSize = btn.dataset.size;
    });
  });

  document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('border-primary-500', 'scale-110'));
      swatch.classList.add('border-primary-500', 'scale-110');
      selectedColor = swatch.dataset.color;
    });
  });

  let qty = 1;
  document.getElementById('qty-plus').addEventListener('click', () => {
    qty++;
    document.getElementById('qty-display').textContent = qty;
  });
  document.getElementById('qty-minus').addEventListener('click', () => {
    if (qty > 1) qty--;
    document.getElementById('qty-display').textContent = qty;
  });

  // Add to Cart
  document.getElementById('add-to-cart-btn').addEventListener('click', () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    const cartItem = {
      ...product,
      quantity: qty,
      selectedSize,
      selectedColor
    };
    addToCart(cartItem);
    alert(`Added ${product.name} (${selectedSize} - ${selectedColor}) to cart!`);
  });
}