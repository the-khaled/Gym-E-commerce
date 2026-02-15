import { getAllProducts, getProductById } from '../services/products.js';
import { addToCart, getCartCount } from '../services/cart.js';

// ==================== STATE ====================
const allProducts = getAllProducts();
let filteredProducts = [...allProducts];
let currentPage = 1;
const pageSize = 12; // 12 عشان يبقى مثالي مع 4 كروت

const currentFilter = {
  sport: 'all',
  productType: 'all',
  gender: 'all',
  priceMin: 0,
  priceMax: 999999,
  sizes: [],
  colors: []
};

// ==================== RENDER PAGE ====================
export async function renderProducts() {
  return `
    <div class="bg-[#0f172a] min-h-screen py-10">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Header -->
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
          <h1 class="text-5xl font-bold tracking-tighter">All Products</h1>
          <div class="relative w-full lg:w-96">
            <input id="product-search" type="text" placeholder="Search products..." 
                   class="w-full bg-zinc-900 border border-zinc-700 rounded-3xl py-4 pl-12 pr-6 focus:outline-none focus:border-primary-500 transition-all">
            <i class="fa-solid fa-magnifying-glass absolute left-5 top-4 text-zinc-400"></i>
          </div>
        </div>

        <div class="flex flex-col lg:flex-row gap-10">
          <!-- Filters Sidebar - 28% width -->
          <aside class="lg:w-72 bg-zinc-950 border border-zinc-800 rounded-3xl p-8 h-fit sticky top-8">
            <div class="flex items-center justify-between mb-8">
              <h3 class="font-semibold text-xl flex items-center gap-3">
                <i class="fa-solid fa-filter"></i> Filters
              </h3>
              <button id="reset-filters" class="text-xs text-primary-500 hover:text-primary-400">Reset all</button>
            </div>

            ${renderFilterSection('By Sport', 'sport', ['all', 'jogging', 'surfing', 'pilates', 'stretching'])}
            ${renderFilterSection('By Product', 'product', ['all', 'T-shirt', 'Leggings', 'Swimming costume', 'Socks', 'Flip-flops'])}
            ${renderFilterSection('By Gender', 'gender', ['all', "Women's", "Men's", "Girls'", "Boys'", 'Baby girl'])}

            <!-- Price -->
            <div class="mb-8">
              <p class="text-zinc-400 text-sm mb-3">Price Range</p>
              <div class="flex gap-4">
                <div class="flex-1">
                  <label class="text-xs text-zinc-500 block mb-1">Min</label>
                  <input id="price-min" type="number" value="0" class="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-3 text-sm">
                </div>
                <div class="flex-1">
                  <label class="text-xs text-zinc-500 block mb-1">Max</label>
                  <input id="price-max" type="number" value="999999" class="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-3 text-sm">
                </div>
              </div>
              <button id="apply-price" class="mt-4 w-full bg-primary-500 hover:bg-primary-600 py-3.5 rounded-2xl text-sm font-medium transition">Apply Price</button>
            </div>

            <!-- Size -->
            <div class="mb-8">
              <p class="text-zinc-400 text-sm mb-3">Size</p>
              <div class="flex flex-wrap gap-3" id="size-filters">
                ${['S', 'M', 'L', 'XL'].map(s => `
                  <button data-size="${s}" class="size-btn w-11 h-11 border border-zinc-700 rounded-2xl hover:bg-zinc-800 flex items-center justify-center text-sm transition">${s}</button>
                `).join('')}
              </div>
            </div>

            <!-- Color -->
            <div>
              <p class="text-zinc-400 text-sm mb-3">Color</p>
              <div class="flex gap-3 flex-wrap" id="color-filters">
                ${[
      { name: 'Black', hex: 'black' },
      { name: 'Blue', hex: 'blue-500' },
      { name: 'Green', hex: 'green-500' },
      { name: 'Turquoise', hex: 'teal-400' },
      { name: 'Brown', hex: 'amber-800' },
      { name: 'Bordeaux', hex: 'red-800' },
      { name: 'Purple', hex: 'purple-500' }
    ].map(c => `
                  <div data-color="${c.name}" class="color-swatch w-10 h-10 bg-${c.hex} rounded-2xl border-2 border-transparent hover:border-white cursor-pointer transition"></div>
                `).join('')}
              </div>
            </div>
          </aside>

          <!-- Products - 72% width -->
          <main class="flex-1">
            <div id="products-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 min-h-[800px]"></div>
            <div id="pagination" class="mt-16 flex justify-center"></div>
          </main>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div id="product-modal" class="hidden fixed inset-0 bg-black/95 flex items-center justify-center z-[100]">
      <div id="modal-content" class="bg-zinc-900 rounded-3xl max-w-5xl w-full mx-4 overflow-hidden"></div>
    </div>
  `;
}

// ==================== FILTER SECTION HELPER ====================
function renderFilterSection(title, type, options) {
  return `
    <div class="mb-8">
      <p class="text-zinc-400 text-sm mb-3">${title}</p>
      <div class="flex flex-wrap gap-2" id="${type}-filters">
        ${options.map(opt => `
          <button data-value="${opt}" 
                  class="filter-btn px-5 py-2 rounded-2xl text-sm transition-all ${opt === 'all' ? 'bg-primary-500 text-white' : 'bg-zinc-900 hover:bg-zinc-800'}">
            ${opt === 'all' ? 'See all' : opt}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

// ==================== RENDER GRID ====================
function renderProductsGrid(products) {
  const grid = document.getElementById('products-grid');
  const start = (currentPage - 1) * pageSize;
  const pageProducts = products.slice(start, start + pageSize);

  grid.innerHTML = pageProducts.map(product => `
    <div class="product-card group bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden hover:border-primary-500/50 transition-all duration-300 cursor-pointer" data-id="${product.id}">
      <div class="relative">
        <img src="${product.image}" class="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500">
        <div class="absolute top-4 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full">${product.rating} ★</div>
      </div>
      <div class="p-6">
        <div class="flex justify-between text-xs text-zinc-500">
          <span>${product.productType}</span>
          <span class="capitalize">${product.sport}</span>
        </div>
        <h3 class="font-semibold text-lg mt-3 line-clamp-2 min-h-[3.2em]">${product.name}</h3>
        <div class="mt-6 flex items-end justify-between">
          <span class="text-3xl font-bold">$${product.price}</span>
          <button class="add-to-cart-btn bg-primary-500 hover:bg-primary-600 transition-all px-7 py-3 rounded-2xl text-sm font-medium">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');

  attachCardEvents();
  renderPagination();
}

// ==================== EVENTS ====================
function attachCardEvents() {
  const grid = document.getElementById('products-grid');

  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.add-to-cart-btn')) {
        window.location.hash = `#product-${card.dataset.id}`;
      }
    });
  });

  grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopImmediatePropagation();
      const id = parseInt(btn.closest('.product-card').dataset.id);
      addToCart(getProductById(id));
      updateCartCount();
      btn.innerHTML = '✓ Added';
      setTimeout(() => btn.innerHTML = 'Add to Cart', 1400);
    });
  });
}

function renderPagination() {
  const totalPages = Math.ceil(filteredProducts.length / pageSize) || 1;
  document.getElementById('pagination').innerHTML = `
    <div class="flex items-center gap-8 text-sm">
      <button id="prev-btn" class="px-8 py-4 border border-zinc-700 rounded-3xl hover:bg-zinc-800 transition ${currentPage === 1 ? 'opacity-40 pointer-events-none' : ''}">← Previous</button>
      <span class="text-zinc-400">Page <span class="font-bold text-white">${currentPage}</span> of ${totalPages}</span>
      <button id="next-btn" class="px-8 py-4 border border-zinc-700 rounded-3xl hover:bg-zinc-800 transition ${currentPage === totalPages ? 'opacity-40 pointer-events-none' : ''}">Next →</button>
    </div>
  `;

  document.getElementById('prev-btn').onclick = () => { if (currentPage > 1) { currentPage--; renderProductsGrid(filteredProducts); } };
  document.getElementById('next-btn').onclick = () => { if (currentPage < totalPages) { currentPage++; renderProductsGrid(filteredProducts); } };
}

// ==================== MODAL ====================
function showProductModal(id) {
  const product = getProductById(id);
  const modal = document.getElementById('product-modal');
  const content = document.getElementById('modal-content');

  content.innerHTML = `
    <div class="flex flex-col lg:flex-row">
      <div class="lg:w-1/2">
        <img src="${product.image}" class="w-full h-full object-cover">
      </div>
      <div class="lg:w-1/2 p-10">
        <button id="close-modal" class="float-right text-4xl text-zinc-400 hover:text-white">×</button>
        <div class="text-primary-500 text-sm">${product.productType} • ${product.sport}</div>
        <h2 class="text-3xl font-bold mt-3">${product.name}</h2>
        <div class="mt-4 flex items-center gap-4">
          <span class="text-4xl font-bold">$${product.price}</span>
          <span class="text-sm bg-green-500/10 text-green-400 px-4 py-1 rounded-full">${product.rating} ★</span>
        </div>
        <p class="text-zinc-400 mt-6">${product.description}</p>
        <button id="modal-add-btn" class="mt-10 w-full bg-primary-500 hover:bg-primary-600 py-5 rounded-2xl text-lg font-semibold">Add to Cart</button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');

  document.getElementById('close-modal').onclick = () => modal.classList.add('hidden');
  document.getElementById('modal-add-btn').onclick = () => {
    addToCart(product);
    updateCartCount();
    alert('Added successfully!');
    modal.classList.add('hidden');
  };
}

// ==================== CART & FILTERS ====================
function updateCartCount() {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = getCartCount();
}

function applyFilters() {
  let filtered = [...allProducts];

  if (currentFilter.sport !== 'all') filtered = filtered.filter(p => p.sport === currentFilter.sport);
  if (currentFilter.productType !== 'all') filtered = filtered.filter(p => p.productType === currentFilter.productType);
  if (currentFilter.gender !== 'all') filtered = filtered.filter(p => p.gender === currentFilter.gender);
  filtered = filtered.filter(p => p.price >= currentFilter.priceMin && p.price <= currentFilter.priceMax);
  if (currentFilter.sizes.length) filtered = filtered.filter(p => currentFilter.sizes.some(s => p.sizes.includes(s)));
  if (currentFilter.colors.length) filtered = filtered.filter(p => currentFilter.colors.some(c => p.colors.includes(c)));

  filteredProducts = filtered;
  currentPage = 1;
  renderProductsGrid(filteredProducts);
}

function initFilters() {
  // Single select filters
  ['sport', 'product', 'gender'].forEach(type => {
    document.querySelectorAll(`#${type}-filters button`).forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll(`#${type}-filters button`).forEach(b => b.classList.remove('bg-primary-500'));
        btn.classList.add('bg-primary-500');
        currentFilter[type === 'product' ? 'productType' : type] = btn.dataset.value;
        applyFilters();
      });
    });
  });

  // Price
  document.getElementById('apply-price').addEventListener('click', () => {
    currentFilter.priceMin = parseInt(document.getElementById('price-min').value) || 0;
    currentFilter.priceMax = parseInt(document.getElementById('price-max').value) || 999999;
    applyFilters();
  });

  // Size multi-select
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const size = btn.dataset.size;
      if (currentFilter.sizes.includes(size)) {
        currentFilter.sizes = currentFilter.sizes.filter(s => s !== size);
        btn.classList.remove('bg-primary-500', 'border-primary-500');
      } else {
        currentFilter.sizes.push(size);
        btn.classList.add('bg-primary-500', 'border-primary-500');
      }
      applyFilters();
    });
  });

  // Color multi-select
  document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      const color = swatch.dataset.color;
      if (currentFilter.colors.includes(color)) {
        currentFilter.colors = currentFilter.colors.filter(c => c !== color);
        swatch.classList.remove('border-primary-500', 'scale-110');
      } else {
        currentFilter.colors.push(color);
        swatch.classList.add('border-primary-500', 'scale-110');
      }
      applyFilters();
    });
  });

  // Search
  document.getElementById('product-search').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    filteredProducts = allProducts.filter(p =>
      p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
    );
    currentPage = 1;
    renderProductsGrid(filteredProducts);
  });

  // Reset
  document.getElementById('reset-filters').addEventListener('click', () => {
    Object.assign(currentFilter, { sport: 'all', productType: 'all', gender: 'all', priceMin: 0, priceMax: 999999, sizes: [], colors: [] });
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('bg-primary-500'));
    document.querySelectorAll('.filter-btn[data-value="all"]').forEach(b => b.classList.add('bg-primary-500'));
    document.querySelectorAll('.size-btn, .color-swatch').forEach(el => el.classList.remove('bg-primary-500', 'border-primary-500', 'scale-110'));
    filteredProducts = [...allProducts];
    currentPage = 1;
    renderProductsGrid(filteredProducts);
  });
}

// ==================== INIT ====================
export function initProductsPage() {
  renderProductsGrid(filteredProducts);
  initFilters();
  updateCartCount();
}