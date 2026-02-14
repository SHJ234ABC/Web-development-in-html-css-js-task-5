// TechStore - Complete E-Commerce Application
// Optimized for Performance and Cross-Browser Compatibility

// ==================== DATA & STATE ====================
const productsData = [
    { id: 1, name: "iPhone 15 Pro", category: "Smartphones", price: 134900, originalPrice: 149900, rating: 4.8, reviews: 2453, icon: "📱", onSale: true, image: "iphone.jpg" },
    { id: 2, name: "Samsung Galaxy S24", category: "Smartphones", price: 89999, originalPrice: 99999, rating: 4.6, reviews: 1876, icon: "📱", onSale: true, image: "samsung.jpg" },
    { id: 3, name: "MacBook Pro M3", category: "Laptops", price: 199900, originalPrice: null, rating: 4.9, reviews: 987, icon: "💻", onSale: false, image: "macbook.jpg" },
    { id: 4, name: "Dell XPS 15", category: "Laptops", price: 124900, originalPrice: 139900, rating: 4.7, reviews: 654, icon: "💻", onSale: true, image: "dell.jpg" },
    { id: 5, name: "Sony WH-1000XM5", category: "Headphones", price: 29990, originalPrice: 34990, rating: 4.8, reviews: 3421, icon: "🎧", onSale: true, image: "sony.jpg" },
    { id: 6, name: "AirPods Pro", category: "Headphones", price: 24900, originalPrice: null, rating: 4.7, reviews: 5234, icon: "🎧", onSale: false, image: "airpods.jpg" },
    { id: 7, name: "iPad Air", category: "Tablets", price: 59900, originalPrice: 64900, rating: 4.6, reviews: 1432, icon: "📱", onSale: true, image: "ipad.jpg" },
    { id: 8, name: "Samsung Tab S9", category: "Tablets", price: 52900, originalPrice: null, rating: 4.5, reviews: 876, icon: "📱", onSale: false, image: "tab.jpg" },
    { id: 9, name: "Canon EOS R6", category: "Cameras", price: 249900, originalPrice: null, rating: 4.9, reviews: 543, icon: "📷", onSale: false, image: "canon.jpg" },
    { id: 10, name: "Sony A7 IV", category: "Cameras", price: 219900, originalPrice: 239900, rating: 4.8, reviews: 432, icon: "📷", onSale: true, image: "sonya7.jpg" },
    { id: 11, name: "Apple Watch Series 9", category: "Smartwatches", price: 44900, originalPrice: null, rating: 4.7, reviews: 2134, icon: "⌚", onSale: false, image: "watch.jpg" },
    { id: 12, name: "Fitbit Sense 2", category: "Smartwatches", price: 24990, originalPrice: 29990, rating: 4.4, reviews: 1567, icon: "⌚", onSale: true, image: "fitbit.jpg" }
];

const categories = [
    { name: "Smartphones", icon: "📱", count: 45 },
    { name: "Laptops", icon: "💻", count: 32 },
    { name: "Headphones", icon: "🎧", count: 28 },
    { name: "Tablets", icon: "📱", count: 18 },
    { name: "Cameras", icon: "📷", count: 15 },
    { name: "Smartwatches", icon: "⌚", count: 22 }
];

// Application State
const state = {
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    products: productsData,
    filteredProducts: productsData,
    currentCategory: 'all',
    currentSort: 'featured',
    maxPrice: 50000,
    searchTerm: '',
    theme: localStorage.getItem('theme') || 'light',
    productsPerPage: 8,
    currentPage: 1
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 500);

    // Initialize theme
    document.documentElement.setAttribute('data-theme', state.theme);
    
    // Setup event listeners
    setupEventListeners();
    
    // Render initial content
    renderCategories();
    renderProducts();
    renderDeals();
    updateCart();
    
    // Start countdown timer
    startCountdown();
    
    // Setup intersection observer for lazy loading
    setupLazyLoading();
    
    // Setup scroll effects
    setupScrollEffects();
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Mobile menu
    document.getElementById('mobileMenuToggle').addEventListener('click', toggleMobileMenu);
    
    // Search
    document.getElementById('searchBtn').addEventListener('click', openSearch);
    document.getElementById('searchClose').addEventListener('click', closeSearch);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Cart
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);
    
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Filters
    document.getElementById('categoryFilter').addEventListener('change', handleCategoryFilter);
    document.getElementById('sortFilter').addEventListener('change', handleSort);
    document.getElementById('priceRange').addEventListener('input', handlePriceFilter);
    
    // Load more
    document.getElementById('loadMoreBtn').addEventListener('click', loadMoreProducts);
    
    // Newsletter
    document.getElementById('newsletterForm').addEventListener('submit', handleNewsletter);
    
    // Contact form
    document.getElementById('contactForm').addEventListener('submit', handleContact);
    
    // Back to top
    document.getElementById('backToTop').addEventListener('click', scrollToTop);
    
    // Window events
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', debounce(handleResize, 250));
}

// ==================== NAVIGATION ====================
function handleNavigation(e) {
    e.preventDefault();
    const target = e.target.getAttribute('href');
    
    // Update active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Smooth scroll
    const section = document.querySelector(target);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Close mobile menu
    document.getElementById('navLinks').classList.remove('active');
}

function toggleMobileMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

// ==================== SEARCH ====================
function openSearch() {
    document.getElementById('searchOverlay').classList.remove('hidden');
    document.getElementById('searchInput').focus();
}

function closeSearch() {
    document.getElementById('searchOverlay').classList.add('hidden');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').innerHTML = '';
}

function handleSearch(e) {
    const term = e.target.value.toLowerCase().trim();
    const results = state.products.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.category.toLowerCase().includes(term)
    );
    
    const resultsContainer = document.getElementById('searchResults');
    
    if (term === '') {
        resultsContainer.innerHTML = '';
        return;
    }
    
    if (results.length === 0) {
        resultsContainer.innerHTML = '<p>No products found</p>';
        return;
    }
    
    resultsContainer.innerHTML = results.map(product => `
        <div class="search-result-item" onclick="selectProduct(${product.id})">
            <span>${product.icon}</span>
            <div>
                <strong>${product.name}</strong>
                <p>${product.category} - ₹${product.price.toLocaleString('en-IN')}</p>
            </div>
        </div>
    `).join('');
}

function selectProduct(id) {
    closeSearch();
    const product = state.products.find(p => p.id === id);
    if (product) {
        addToCart(product);
    }
}

// ==================== THEME ====================
function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
    
    document.querySelector('.sun-icon').classList.toggle('hidden');
    document.querySelector('.moon-icon').classList.toggle('hidden');
}

// ==================== CATEGORIES ====================
function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    const select = document.getElementById('categoryFilter');
    
    grid.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.name}')">
            <div class="category-icon">${cat.icon}</div>
            <h3>${cat.name}</h3>
            <p>${cat.count} products</p>
        </div>
    `).join('');
    
    select.innerHTML = `
        <option value="all">All Categories</option>
        ${categories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('')}
    `;
}

function filterByCategory(category) {
    state.currentCategory = category;
    document.getElementById('categoryFilter').value = category;
    filterProducts();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// ==================== PRODUCTS ====================
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const productsToShow = state.filteredProducts.slice(0, state.currentPage * state.productsPerPage);
    
    if (productsToShow.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <h3>No products found</h3>
                <p>Try adjusting your filters</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    
    // Show/hide load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (productsToShow.length < state.filteredProducts.length) {
        loadMoreBtn.style.display = 'block';
    } else {
        loadMoreBtn.style.display = 'none';
    }
}

function createProductCard(product) {
    return `
        <div class="product-card fade-in">
            <div class="product-image">
                ${product.icon}
                ${product.onSale ? '<div class="sale-badge">SALE</div>' : ''}
            </div>
            <div class="product-content">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(Math.floor(product.rating))}</span>
                    <span>${product.rating} (${product.reviews.toLocaleString('en-IN')})</span>
                </div>
                <div class="product-price">
                    <span class="price-current">₹${product.price.toLocaleString('en-IN')}</span>
                    ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toLocaleString('en-IN')}</span>` : ''}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

function renderDeals() {
    const grid = document.getElementById('dealsGrid');
    const deals = state.products.filter(p => p.onSale).slice(0, 4);
    grid.innerHTML = deals.map(product => createProductCard(product)).join('');
}

// ==================== FILTERS ====================
function handleCategoryFilter(e) {
    state.currentCategory = e.target.value;
    filterProducts();
}

function handleSort(e) {
    state.currentSort = e.target.value;
    sortProducts();
    renderProducts();
}

function handlePriceFilter(e) {
    state.maxPrice = parseInt(e.target.value);
    document.getElementById('priceValue').textContent = state.maxPrice.toLocaleString('en-IN');
    filterProducts();
}

function filterProducts() {
    state.filteredProducts = state.products.filter(product => {
        const matchesCategory = state.currentCategory === 'all' || product.category === state.currentCategory;
        const matchesPrice = product.price <= state.maxPrice;
        return matchesCategory && matchesPrice;
    });
    
    sortProducts();
    state.currentPage = 1;
    renderProducts();
}

function sortProducts() {
    const sorted = [...state.filteredProducts];
    
    switch(state.currentSort) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            sorted.reverse();
            break;
    }
    
    state.filteredProducts = sorted;
}

function loadMoreProducts() {
    state.currentPage++;
    renderProducts();
}

// ==================== CART ====================
function addToCart(product) {
    const existingItem = state.cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        state.cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCart();
    showToast(`${product.name} added to cart!`);
}

function removeFromCart(id) {
    state.cart = state.cart.filter(item => item.id !== id);
    saveCart();
    updateCart();
}

function updateQuantity(id, change) {
    const item = state.cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCart();
        }
    }
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotal = document.getElementById('cartTotal');
    const cartFooter = document.getElementById('cartFooter');
    
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartBadge.textContent = totalItems;
    cartTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
    
    if (state.cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartFooter.style.display = 'none';
    } else {
        cartItems.innerHTML = state.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.icon}</div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">&times;</button>
            </div>
        `).join('');
        cartFooter.style.display = 'block';
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(state.cart));
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    document.getElementById('cartOverlay').classList.toggle('active');
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('active');
}

function handleCheckout() {
    if (state.cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Checkout - Total: ₹${total.toLocaleString('en-IN')}\n\nThis is a demo. In production, this would redirect to payment gateway.`);
}

// ==================== COUNTDOWN TIMER ====================
function startCountdown() {
    const endTime = new Date().getTime() + (24 * 60 * 60 * 1000); // 24 hours from now
    
    setInterval(() => {
        const now = new Date().getTime();
        const distance = endTime - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('countdownTimer').textContent = 
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

// ==================== FORMS ====================
function handleNewsletter(e) {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    const message = document.getElementById('newsletterMessage');
    
    message.textContent = 'Thank you for subscribing!';
    message.style.color = 'var(--success)';
    
    setTimeout(() => {
        message.textContent = '';
        e.target.reset();
    }, 3000);
}

function handleContact(e) {
    e.preventDefault();
    const message = document.getElementById('contactMessage');
    
    message.textContent = 'Message sent successfully!';
    message.style.color = 'var(--success)';
    
    setTimeout(() => {
        message.textContent = '';
        e.target.reset();
    }, 3000);
}

// ==================== SCROLL EFFECTS ====================
function setupScrollEffects() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

function handleScroll() {
    // Add any scroll-based animations here
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== LAZY LOADING ====================
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ==================== UTILITIES ====================
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function handleResize() {
    // Handle any resize-specific logic
}

// ==================== PERFORMANCE MONITORING ====================
if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page Load Time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
    });
}

// ==================== SERVICE WORKER (FOR PWA) ====================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js'); // Uncomment in production
    });
}
