import { getAllProducts } from '../services/products.js';

export async function renderHome() {
  return `
    <!-- Hero -->
    <section class="w-full h-screen flex items-center relative bg-[url('https://t3.ftcdn.net/jpg/06/51/49/90/360_F_651499051_tQQimfoC1v8z8cD7m0mQjXElxJrMFppt.jpg')] bg-cover bg-center overflow-hidden">
      <div class="absolute inset-0 bg-black/70"></div>
      <div class="relative max-w-7xl mx-auto px-6 w-full">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div class="text-center md:text-left animate-fade-in">
            <h1 class="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8">
              EMPOWER YOURSELF<br>
              ACHIEVE MORE<br>
              <span class="text-primary-500 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-1 after:bg-primary-500/30 after:rounded-full">GEAR UP NOW</span>
            </h1>
            <!-- زر معدل - أصغر وأكثر تناسقًا -->
            <a href="#products" class="inline-block px-8 py-4 bg-primary-500 hover:bg-primary-600 rounded-2xl font-semibold text-xl transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/50">
              Shop Now
            </a>
          </div>
          <div class="hidden md:flex justify-center animate-fade-in" style="animation-delay: 0.2s">
            <img src="../images/pngwing.com.png" class="w-[420px] drop-shadow-2xl hover:scale-105 transition-transform duration-500">
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="py-20 bg-zinc-950">
      <div class="max-w-7xl mx-auto px-6">
        <h2 class="text-4xl font-bold text-center mb-12 animate-fade-in">Shop by Category</h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-6" id="categories-grid">
          <!-- Filled by JS -->
        </div>
      </div>
    </section>

    <!-- Best Sellers -->
    <section class="py-20 bg-[#0f172a]">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex justify-between items-end mb-12">
          <h2 class="text-4xl font-bold animate-fade-in">Best Sellers</h2>
          <a href="#products" class="text-primary-500 hover:text-primary-600 transition-all hover:translate-x-1 inline-flex items-center gap-2 text-lg">
            View All <span class="text-xl">→</span>
          </a>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6" id="best-sellers-grid">
          <!-- Filled by JS -->
        </div>
      </div>
    </section>

    <!-- Featured -->
    <section class="py-20 bg-zinc-950">
      <div class="max-w-7xl mx-auto px-6">
        <h2 class="text-4xl font-bold mb-12 animate-fade-in">Featured This Week</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6" id="featured-grid">
          <!-- Filled by JS -->
        </div>
      </div>
    </section>

    <!-- Trust Bar -->
    <div class="bg-zinc-900 py-10">
      <div class="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-x-16 gap-y-6 text-zinc-400 text-sm">
        <div class="flex items-center gap-3 group hover:text-primary-500 transition-colors"><i class="fa-solid fa-truck text-primary-500 group-hover:scale-110 transition-transform"></i> Free Shipping Over $500</div>
        <div class="flex items-center gap-3 group hover:text-primary-500 transition-colors"><i class="fa-solid fa-shield-halved text-primary-500 group-hover:scale-110 transition-transform"></i> 2 Years Warranty</div>
        <div class="flex items-center gap-3 group hover:text-primary-500 transition-colors"><i class="fa-solid fa-rotate text-primary-500 group-hover:scale-110 transition-transform"></i> 30 Days Return</div>
      </div>
    </div>
  `;
}

// دالة لملء الصفحة بالمنتجات والكاتيجوري
export function initHome() {
  const products = getAllProducts();

  const categories = [
    { name: "Men's", icon: "fa-solid fa-user" },
    { name: "Women's", icon: "fa-solid fa-user" },
    { name: "Kids", icon: "fa-solid fa-child" },
    { name: "Babies", icon: "fa-solid fa-baby" },
    { name: "All", icon: "fa-solid fa-users" }
  ];
  
  document.getElementById('categories-grid').innerHTML = categories.map((cat, index) => `
    <div onclick="window.location.hash = '#products'" 
         class="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-primary-500 rounded-2xl p-6 text-center cursor-pointer transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-primary-500/20 animate-scale-in"
         style="animation-delay: ${index * 0.1}s">
      <i class="fa ${cat.icon} text-2xl mb-3 text-primary-500"></i>
      <h3 class="font-semibold text-base">${cat.name}</h3>
    </div>
  `).join('');

  const bestSellers = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);
  
  document.getElementById('best-sellers-grid').innerHTML = bestSellers.map((p, index) => `
    <div onclick="window.location.hash = '#product-${p.id}'" 
         class="cursor-pointer transition-all hover:scale-105 animate-fade-in group"
         style="animation-delay: ${index * 0.1}s">
      <div class="relative overflow-hidden rounded-2xl bg-zinc-900 aspect-square">
        <img src="${p.image}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
        <div class="absolute top-2 right-2 bg-primary-500 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          ${p.rating} ★
        </div>
      </div>
      <div class="p-4">
        <h4 class="font-semibold text-sm line-clamp-2 group-hover:text-primary-500 transition-colors">${p.name}</h4>
        <p class="text-primary-500 font-bold mt-1 text-lg">$${p.price}</p>
      </div>
    </div>
  `).join('');

  const featured = [...products].sort(() => 0.5 - Math.random()).slice(0, 4);
  
  document.getElementById('featured-grid').innerHTML = featured.map((p, index) => `
    <div onclick="window.location.hash = '#product-${p.id}'" 
         class="cursor-pointer transition-all hover:scale-105 animate-fade-in group"
         style="animation-delay: ${index * 0.1}s">
      <div class="relative overflow-hidden rounded-2xl bg-zinc-900 aspect-square">
        <img src="${p.image}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
        <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div class="p-4">
        <h4 class="font-semibold text-sm line-clamp-2 group-hover:text-primary-500 transition-colors">${p.name}</h4>
        <p class="text-primary-500 font-bold mt-1 text-lg">$${p.price}</p>
      </div>
    </div>
  `).join('');
}