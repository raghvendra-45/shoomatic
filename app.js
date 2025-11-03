// Shoomatic E-commerce Application JavaScript
const API_BASE = 'http://localhost:3000';

// Sample data initialization
const sampleProducts = [
    {
        id: 1,
        name: "Sport Boots Premium",
        description: "High-quality sports boots designed for comfort and performance. Perfect for athletic activities and casual wear.",
        price: 92.00,
        category: "shoes",
        subcategory: "boots",
        colors: ["black", "white", "red", "blue"],
        sizes: ["7", "8", "9", "10", "11"],
        image: "img/featured/1.jpg",
        rating: 4.5,
        stock: 25,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 2,
        name: "Men's Fashion T-Shirt",
        description: "Premium cotton t-shirt with modern fit. Comfortable fabric that's perfect for everyday wear.",
        price: 139.00,
        category: "clothing",
        subcategory: "tshirts",
        colors: ["black", "white", "gray", "navy"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "img/clothes/1.jpg",
        rating: 4.2,
        stock: 40,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 3,
        name: "Classic Sneakers",
        description: "Stylish and comfortable sneakers for daily wear. Made with high-quality materials.",
        price: 75.00,
        category: "shoes",
        subcategory: "sneakers",
        colors: ["white", "black", "red"],
        sizes: ["7", "8", "9", "10", "11", "12"],
        image: "img/shoes/8.jpg",
        rating: 4.8,
        stock: 30,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 4,
        name: "Premium Handbag",
        description: "Elegant handbag made from genuine leather. Perfect for professional and casual occasions.",
        price: 65.00,
        category: "accessories",
        subcategory: "bags",
        colors: ["brown", "black", "tan"],
        sizes: ["One Size"],
        image: "img/featured/2.jpg",
        rating: 4.6,
        stock: 15,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 5,
        name: "Coffee Mug Set",
        description: "Set of premium ceramic mugs perfect for coffee lovers. Dishwasher and microwave safe.",
        price: 25.00,
        category: "accessories",
        subcategory: "mugs",
        colors: ["white", "blue", "green", "red"],
        sizes: ["350ml", "450ml"],
        image: "img/featured/3.jpg",
        rating: 4.3,
        stock: 50,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 6,
        name: "Denim Jeans",
        description: "Classic fit denim jeans made from premium cotton. Comfortable and durable for everyday wear.",
        price: 85.00,
        category: "clothing",
        subcategory: "pants",
        colors: ["blue", "black", "gray"],
        sizes: ["28", "30", "32", "34", "36", "38"],
        image: "img/clothes/2.jpg",
        rating: 4.4,
        stock: 35,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 7,
        name: "Luxury Watch",
        description: "Elegant timepiece with precision movement. Perfect for formal and casual occasions.",
        price: 299.00,
        category: "watches",
        subcategory: "luxury",
        colors: ["silver", "gold", "black"],
        sizes: ["One Size"],
        image: "img/watches/1.jpg",
        rating: 4.7,
        stock: 20,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 8,
        name: "Running Shoes",
        description: "High-performance running shoes with advanced cushioning technology.",
        price: 120.00,
        category: "shoes",
        subcategory: "running",
        colors: ["white", "black", "blue"],
        sizes: ["7", "8", "9", "10", "11", "12"],
        image: "img/shoes/7.jpg",
        rating: 4.9,
        stock: 45,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 9,
        name: "Summer Dress",
        description: "Light and comfortable summer dress perfect for warm weather.",
        price: 89.00,
        category: "clothing",
        subcategory: "dresses",
        colors: ["white", "blue", "pink", "yellow"],
        sizes: ["S", "M", "L", "XL"],
        image: "img/clothes/3.jpg",
        rating: 4.3,
        stock: 30,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 10,
        name: "Smart Watch",
        description: "Advanced smartwatch with fitness tracking and smartphone connectivity.",
        price: 199.00,
        category: "watches",
        subcategory: "smart",
        colors: ["black", "white", "rose gold"],
        sizes: ["One Size"],
        image: "img/watches/2.jpg",
        rating: 4.5,
        stock: 25,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 11,
        name: "Casual Sneakers",
        description: "Comfortable everyday sneakers with modern design.",
        price: 95.00,
        category: "shoes",
        subcategory: "casual",
        colors: ["white", "black", "gray"],
        sizes: ["7", "8", "9", "10", "11", "12"],
        image: "img/shoes/6.jpg",
        rating: 4.6,
        stock: 40,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    },
    {
        id: 12,
        name: "Formal Shirt",
        description: "Classic formal shirt perfect for business and special occasions.",
        price: 79.00,
        category: "clothing",
        subcategory: "shirts",
        colors: ["white", "blue", "pink"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "img/clothes/4.jpg",
        rating: 4.4,
        stock: 35,
        adminLocation: {lat: 40.7128, lng: -74.0060}
    }
];

// Global state
let currentUser = null;
let currentPage = 'home';
let currentProduct = null;
let selectedColor = null;
let selectedSize = null;
let filters = {
    category: 'all',
    colors: [],
    sizes: [],
    priceRange: null,
    deliveryDays: null,
    searchQuery: ''
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing Shoomatic application...');
    
    // Load user session first before anything else
    loadUserSession();
    
    initializeData();
    initializeEventListeners();
    initializeTheme();
    updateAuthUI();
    syncProductsFromBackend().finally(() => {
        // Initialize page-specific content based on current page
        const currentPage = getCurrentPage();
        initializePageContent(currentPage);
        updateCartCount();
        console.log('Application initialized successfully');
    });
});

// Load user session from localStorage
function loadUserSession() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            console.log('User session loaded:', currentUser.email, currentUser.role);
        } catch (error) {
            console.error('Error loading user session:', error);
            localStorage.removeItem('currentUser');
            currentUser = null;
        }
    }
}

// Get current page based on the HTML file
function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop();
    
    const pageMap = {
        'home.html': 'home',
        'shop.html': 'shop',
        'product.html': 'product',
        'cart.html': 'cart',
        'contact.html': 'contact',
        'about.html': 'about',
        'login.html': 'login',
        'profile.html': 'profile',
        'admin.html': 'admin'
    };
    
    return pageMap[filename] || 'home';
}

// Initialize page-specific content
function initializePageContent(pageName) {
    switch(pageName) {
        case 'home':
            renderHomePageProducts();
            break;
        case 'shop':
            renderShopProducts();
            renderFilters();
            break;
        case 'product':
            loadProductDetails();
            break;
        case 'cart':
            renderCart();
            break;
        case 'about':
            loadAboutContent();
            break;
        case 'admin':
            if (currentUser && currentUser.role === 'admin') {
                renderAdminProducts();
                loadOrders();
                loadMessages();
                loadAboutContent();
                startAnalyticsStream();
            } else {
                showToast('Access denied. Admin privileges required.', 'error');
                window.location.href = 'home.html';
            }
            break;
        case 'profile':
            if (currentUser) {
                renderProfile();
            } else {
                showToast('Please login to view your profile', 'info');
                window.location.href = 'login.html';
            }
            break;
    }
}

// Data management
function initializeData() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(sampleProducts));
    }
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('orders')) {
        localStorage.setItem('orders', JSON.stringify([]));
    }
}

async function syncProductsFromBackend() {
    try {
        const res = await fetch(`${API_BASE}/api/products`);
        const list = await res.json();
        const mapped = (list || []).map(p => ({
            id: p.id,
            name: p.name,
            description: p.description || '',
            price: Number(p.price) || 0,
            category: p.type || 'accessories',
            subcategory: p.subcategory || '',
            colors: p.color && p.color.length ? p.color : ['default'],
            sizes: p.size && p.size.length ? p.size : ['One Size'],
            image: (p.images && p.images[0]) || `https://via.placeholder.com/300x300/666/fff?text=${encodeURIComponent(p.name)}`,
            rating: p.rating || 4.2,
            stock: p.stock || 0,
            adminLocation: {lat: 40.7128, lng: -74.0060}
        }));
        if (mapped.length) {
            saveProducts(mapped);
        }
    } catch (e) {
        console.warn('Failed to sync products from backend, using local data');
    }
}

function getProducts() {
    return JSON.parse(localStorage.getItem('products') || '[]');
}

function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Theme management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-color-scheme', savedTheme);
    updateThemeToggle();
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-color-scheme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color-scheme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeToggle();
    showToast(`Switched to ${newTheme} mode`, 'info');
}

function updateThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = document.documentElement.getAttribute('data-color-scheme');
    themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
}

// Event listeners
function initializeEventListeners() {
    console.log('Setting up event listeners...');
    
    // Navigation - Links now work with separate HTML files
    // No need for data-page event listeners since we're using regular links

    // Logo navigation
    const logoElement = document.querySelector('.nav-brand h2');
    if (logoElement) {
        logoElement.addEventListener('click', () => {
            window.location.href = 'home.html';
        });
    }

    // Mobile navigation toggle
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            document.getElementById('nav-menu').classList.toggle('active');
        });
    }

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Search functionality - Fix search
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }

    // Cart button
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'cart.html';
        });
    }

    // Auth tabs - Fix tab switching
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const tabName = e.target.getAttribute('data-tab');
            switchAuthTab(tabName);
        });
    });

    // Auth forms - Fix form submissions
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Admin tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const tabName = e.target.getAttribute('data-tab');
            switchAdminTab(tabName);
        });
    });

    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Add product form
    const addProductForm = document.getElementById('add-product-form');
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductForm) {
        addProductForm.addEventListener('submit', handleAddProductBackend);
    }
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            document.getElementById('add-product-modal').classList.remove('hidden');
        });
    }

    // Filters
    const clearFilters = document.getElementById('clear-filters');
    const sortSelect = document.getElementById('sort-select');
    const deliveryFilter = document.getElementById('delivery-filter');
    
    if (clearFilters) {
        clearFilters.addEventListener('click', clearAllFilters);
    }
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
    if (deliveryFilter) {
        deliveryFilter.addEventListener('change', handleDeliveryFilter);
    }

    // Initialize filters
    setTimeout(initializeFilters, 100);
    // Setup dynamic color image fields
    const colorInput = document.getElementById('product-colors');
    if (colorInput) {
        colorInput.addEventListener('blur', setupColorImageFields);
        colorInput.addEventListener('change', setupColorImageFields);
    }
    // Admin about save
    const saveAboutBtn = document.getElementById('save-about-btn');
    if (saveAboutBtn) {
        saveAboutBtn.addEventListener('click', saveAboutContent);
    }
    const saveAdminAddrBtn = document.getElementById('save-admin-address-btn');
    if (saveAdminAddrBtn) {
        saveAdminAddrBtn.addEventListener('click', saveAdminAddress);
    }
    // Review form
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', submitReview);
    }
    
    console.log('Event listeners set up successfully');
}

// Page navigation - Redirect to separate HTML files
function showPage(pageName) {
    console.log('Navigating to page:', pageName);
    
    // Map page names to HTML files
    const pageMap = {
        'home': 'home.html',
        'shop': 'shop.html',
        'product': 'product.html',
        'cart': 'cart.html',
        'contact': 'contact.html',
        'about': 'about.html',
        'login': 'login.html',
        'profile': 'profile.html',
        'admin': 'admin.html'
    };
    
    const targetFile = pageMap[pageName];
    if (targetFile) {
        window.location.href = targetFile;
    } else {
        console.error('Page not found:', pageName);
    }
}

// Authentication - Fix authentication with temporary test accounts
async function handleLogin(e) {
    e.preventDefault();
    console.log('Handling login...');
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (!email || !password) {
        showToast('Please enter both email and password', 'error');
        return;
    }

    try {
        const res = await fetch('https://shoomatic-backend.vercel.app/api/user/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.message || 'Login failed');
        }

        // Save user session and token to localStorage
        const user = {
            email,
            token: data.token,
            role: 'user' // Default to user role
        };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('isLoggedIn', 'true');
        currentUser = user;
        
        updateAuthUI();
        showToast(data.message || 'Login successful!', 'success');
        window.location.href = 'home.html';
        document.getElementById('login-form').reset();
    } catch (err) {
        showToast(err.message || 'Invalid email or password', 'error');
    }
}

async function handleSignup(e) {
    e.preventDefault();
    console.log('Handling signup...');
    
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value.trim();

    if (!name || !email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    try {
        const res = await fetch('https://shoomatic-backend.vercel.app/api/user/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.message || 'Signup failed');
        }

        showToast(data.message || 'Account created successfully! Please login.', 'success');
        document.getElementById('signup-form').reset();
        switchAuthTab('login');
    } catch (err) {
        showToast(err.message || 'Signup failed', 'error');
    }
}

async function logout() {
    try {
        const res = await fetch('https://shoomatic-backend.vercel.app/api/user/logout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentUser?.token}`
            }
        });

        const data = await res.json();
        
        // Clear all local storage items
        currentUser = null;
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('isAdminLoggedIn');
        localStorage.removeItem('adminUser');
        
        updateAuthUI();
        showToast(data.message || 'Logged out successfully!', 'success');
        window.location.href = 'home.html';
    } catch (err) {
        // Even if the API call fails, we should still log out locally
        currentUser = null;
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('isAdminLoggedIn');
        localStorage.removeItem('adminUser');
        
        updateAuthUI();
        showToast('Logged out successfully!', 'success');
        window.location.href = 'home.html';
    }
}

function updateAuthUI() {
    const authLink = document.getElementById('auth-link');
    const profileLink = document.getElementById('profile-link');
    const adminLink = document.getElementById('admin-link');
    const adminProfileLink = document.getElementById('admin-profile-link');
    
    // Get all customer navigation links
    const homeLink = document.querySelector('a[href="home.html"]');
    const shopLink = document.querySelector('a[href="shop.html"]');
    const aboutLink = document.querySelector('a[href="about.html"]');
    const contactLink = document.querySelector('a[href="contact.html"]');
    
    if (currentUser) {
        authLink.style.display = 'none';
        
        if (currentUser.role === 'admin') {
            // Admin user - hide customer navigation, show admin navigation
            profileLink.style.display = 'none';
            adminLink.style.display = 'block';
            if (adminProfileLink) adminProfileLink.style.display = 'block';
            
            // Hide customer navigation links
            if (homeLink) homeLink.style.display = 'none';
            if (shopLink) shopLink.style.display = 'none';
            if (aboutLink) aboutLink.style.display = 'none';
            if (contactLink) contactLink.style.display = 'none';
            
            // Update brand link to go to admin dashboard
            const brandLink = document.querySelector('.nav-brand a');
            if (brandLink) {
                brandLink.href = 'admin.html';
            }
        } else {
            // Regular user - show customer navigation
            profileLink.style.display = 'block';
            adminLink.style.display = 'none';
            if (adminProfileLink) adminProfileLink.style.display = 'none';
            
            // Show customer navigation links
            if (homeLink) homeLink.style.display = 'block';
            if (shopLink) shopLink.style.display = 'block';
            if (aboutLink) aboutLink.style.display = 'block';
            if (contactLink) contactLink.style.display = 'block';
            
            // Update brand link to go to home
            const brandLink = document.querySelector('.nav-brand a');
            if (brandLink) {
                brandLink.href = 'home.html';
            }
        }
    } else {
        // Not logged in - show all customer navigation and login
        authLink.style.display = 'block';
        authLink.textContent = 'Login';
        authLink.href = 'login.html';
        profileLink.style.display = 'none';
        adminLink.style.display = 'none';
        if (adminProfileLink) adminProfileLink.style.display = 'none';
        
        // Show ALL customer navigation links
        if (homeLink) {
            homeLink.style.display = 'block';
            homeLink.classList.remove('active');
        }
        if (shopLink) {
            shopLink.style.display = 'block';
            shopLink.classList.remove('active');
        }
        if (aboutLink) {
            aboutLink.style.display = 'block';
            aboutLink.classList.remove('active');
        }
        if (contactLink) {
            contactLink.style.display = 'block';
            contactLink.classList.remove('active');
        }
        
        // Update brand link to go to home
        const brandLink = document.querySelector('.nav-brand a');
        if (brandLink) {
            brandLink.href = 'home.html';
        }
    }
}

function switchAuthTab(tabName) {
    console.log('Switching auth tab to:', tabName);
    
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.add('hidden');
    });

    const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
    const activeForm = document.getElementById(`${tabName}-form`);
    
    if (activeTab) activeTab.classList.add('active');
    if (activeForm) activeForm.classList.remove('hidden');
}

// Product rendering
function renderFeaturedProducts() {
    const products = getProducts().slice(0, 3);
    const container = document.getElementById('featured-grid');
    if (container) {
        container.innerHTML = products.map(product => createProductCard(product)).join('');
    }
}

// Render all home page product sections
function renderHomePageProducts() {
    renderFeaturedProductsSection();
    renderClothingProductsSection();
    renderWatchProductsSection();
    renderShoeProductsSection();
}

// Render featured products section
function renderFeaturedProductsSection() {
    const products = getProducts();
    const featuredProducts = products.slice(0, 4);
    const container = document.getElementById('featured-products-grid');
    if (!container) return;
    container.innerHTML = featuredProducts.map(product => createHomeProductCard(product)).join('');
}

// Render clothing products section
function renderClothingProductsSection() {
    const products = getProducts();
    const clothingProducts = products.filter(product => product.category === 'clothing').slice(0, 4);
    const container = document.getElementById('clothes-products-grid');
    
    if (!container) return;
    
    container.innerHTML = clothingProducts.map(product => createHomeProductCard(product)).join('');
}

// Render watch products section
function renderWatchProductsSection() {
    const products = getProducts();
    const watchProducts = products.filter(product => product.category === 'watches').slice(0, 4);
    const container = document.getElementById('watches-products-grid');
    
    if (!container) return;
    
    container.innerHTML = watchProducts.map(product => createHomeProductCard(product)).join('');
}

// Render shoe products section
function renderShoeProductsSection() {
    const products = getProducts();
    const shoeProducts = products.filter(product => product.category === 'shoes').slice(0, 4);
    const container = document.getElementById('shoes-products-grid');
    
    if (!container) return;
    
    container.innerHTML = shoeProducts.map(product => createHomeProductCard(product)).join('');
}

// Create product card for home page sections
function createHomeProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    return `
        <div class="product">
            <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none';">
            <div class="star">
                ${stars.split('').map(star => `<i class='fa-solid fa-star'></i>`).join('')}
            </div>
            <div class="p-name">${product.name}</div>
            <div class="p-price">$${product.price.toFixed(2)}</div>
            <button class="buy-btn" onclick="showProductDetails(${product.id});event.stopPropagation();">Buy Now</button>
        </div>
    `;
}

function renderShopProducts() {
    const products = getFilteredProducts();
    const container = document.getElementById('shop-grid');
    const resultsCount = document.getElementById('results-count');
    
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try adjusting your filters or search terms</p></div>';
    } else {
        container.innerHTML = products.map(product => createProductCard(product)).join('');
    }
    
    if (resultsCount) {
        resultsCount.textContent = `${products.length} products found`;
    }
}

function createProductCard(product) {
    const deliveryDays = calculateDeliveryDays(product);
    return `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='${product.name}';">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}</span>
                    <span>(${product.rating})</span>
                </div>
                <div class="product-delivery">🚚 ${deliveryDays} days delivery</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="event.stopPropagation(); quickAddToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

// Quick add to cart function for product cards
function quickAddToCart(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const defaultColor = product.colors[0];
    const defaultSize = product.sizes[0];
    
    addToCart(productId, defaultColor, defaultSize, 1);
}

// Product details
function showProductDetails(productId) {
    // Store the product ID in localStorage and redirect to product page
    localStorage.setItem('selectedProductId', productId);
    window.location.href = 'product.html';
}

// Load product details on product page
function loadProductDetails() {
    const productId = localStorage.getItem('selectedProductId');
    if (!productId) {
        window.location.href = 'shop.html';
        return;
    }
    
    const products = getProducts();
    const product = products.find(p => p.id == productId);
    if (!product) {
        window.location.href = 'shop.html';
        return;
    }

    currentProduct = product;
    selectedColor = null;
    selectedSize = null;
    
    const container = document.getElementById('product-details');
    if (!container) return;
    
    const deliveryDays = calculateDeliveryDays(product);
    
    const gallery = [product.image].concat((product.colorImages && Object.values(product.colorImages).flat()) || []).filter(Boolean);
    container.innerHTML = `
        <div class="product-images">
            ${gallery.slice(0,4).map(src => `<img src="${src}" alt="${product.name}" onerror="this.style.display='none';">`).join('') || product.name}
        </div>
        <div class="product-detail-info">
            <h1>${product.name}</h1>
            <div class="product-detail-price">$${product.price.toFixed(2)}</div>
            <div class="product-rating">
                <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}</span>
                <span>(${product.rating} stars)</span>
            </div>
            <p>${product.description}</p>
            <div class="product-delivery">
                <strong>🚚 Delivery:</strong> ${deliveryDays} days
            </div>
            <div class="product-options">
                <div class="option-group">
                    <label>Color:</label>
                    <div class="option-buttons" id="color-options">
                        ${product.colors.map(color => 
                            `<button class="option-btn" data-value="${color}" onclick="selectOption('color', '${color}')">${color}</button>`
                        ).join('')}
                    </div>
                </div>
                <div class="option-group">
                    <label>Size:</label>
                    <div class="option-buttons" id="size-options">
                        ${product.sizes.map(size => 
                            `<button class="option-btn" data-value="${size}" onclick="selectOption('size', '${size}')">${size}</button>`
                        ).join('')}
                    </div>
                </div>
                <div class="quantity-selector">
                    <label>Quantity:</label>
                    <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                    <input type="number" class="quantity-input" id="product-quantity" value="1" min="1" max="${product.stock}">
                    <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                </div>
            </div>
            <button class="btn btn--primary btn--lg" onclick="addToCartFromDetails()">Add to Cart</button>
            <div class="product-stock">
                <strong>Stock:</strong> ${product.stock} available
            </div>
        </div>
    `;
    
    const breadcrumb = document.getElementById('product-breadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = product.name;
    }
    
    loadReviews(product.id);
}

function selectOption(type, value) {
    const container = document.getElementById(`${type}-options`);
    if (!container) return;
    
    container.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    const selectedBtn = container.querySelector(`[data-value="${value}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
        if (type === 'color') {
            selectedColor = value;
        } else if (type === 'size') {
            selectedSize = value;
        }
    }
}

function changeQuantity(delta) {
    const input = document.getElementById('product-quantity');
    if (!input) return;
    
    const newValue = parseInt(input.value) + delta;
    const max = parseInt(input.getAttribute('max'));
    
    if (newValue >= 1 && newValue <= max) {
        input.value = newValue;
    }
}

function addToCartFromDetails() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('product-quantity').value);
    
    if (!selectedColor || !selectedSize) {
        showToast('Please select color and size', 'error');
        return;
    }
    
    addToCart(currentProduct.id, selectedColor, selectedSize, quantity);
}

// Cart functionality
async function checkout() {
    if (!currentUser || !currentUser.token) {
        showToast('Please login to checkout', 'error');
        window.location.href = 'login.html';
        return;
    }
    
    const cart = getCart();
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }

    const address = document.getElementById('checkout-address');
    if (!address || !address.value.trim()) {
        showToast('Please enter delivery address', 'error');
        return;
    }

    // Calculate total and prepare cart items
    const products = getProducts();
    const cartItems = cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return null;
        
        return {
            productId: product.id.toString(),
            productName: product.name,
            quantity: item.quantity,
            price: product.price
        };
    }).filter(Boolean);

    const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    // Prepare checkout data in the required format
    const checkoutData = {
        address: address.value.trim(),
        cartItems,
        totalAmount
    };

    try {
        const res = await fetch('https://shoomatic-backend.vercel.app/api/checkout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentUser.token}`
            },
            body: JSON.stringify(checkoutData)
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || 'Checkout failed');
        }

        // Clear the cart after successful checkout
        saveCart([]);
        updateCartCount();
        showToast(data.message || 'Checkout successful!', 'success');
        
        // Redirect to home page
        window.location.href = 'home.html';
    } catch (err) {
        showToast(err.message || 'Checkout failed. Please try again.', 'error');
    }
}

function addToCart(productId, color = null, size = null, quantity = 1) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // If color and size not provided, use first available
    const selectedColor = color || product.colors[0];
    const selectedSize = size || product.sizes[0];
    
    const cart = getCart();
    const existingItem = cart.find(item => 
        item.productId === productId && 
        item.color === selectedColor && 
        item.size === selectedSize
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            productId,
            color: selectedColor,
            size: selectedSize,
            quantity,
            addedAt: new Date().toISOString()
        });
    }
    
    saveCart(cart);
    showToast(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId, color, size) {
    const cart = getCart();
    const updatedCart = cart.filter(item => 
        !(item.productId === productId && item.color === color && item.size === size)
    );
    saveCart(updatedCart);
    renderCart();
    showToast('Item removed from cart', 'info');
}

function updateCartQuantity(productId, color, size, newQuantity) {
    const cart = getCart();
    const item = cart.find(item => 
        item.productId === productId && item.color === color && item.size === size
    );
    
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId, color, size);
        } else {
            item.quantity = newQuantity;
            saveCart(cart);
            renderCart();
        }
    }
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function renderCart() {
    const cart = getCart();
    const products = getProducts();
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummaryContainer = document.getElementById('cart-summary');
    
    if (!cartItemsContainer || !cartSummaryContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-state"><h3>Your cart is empty</h3><p>Start shopping to add items to your cart</p><a href="shop.html" class="btn btn--primary">Shop Now</a></div>';
        cartSummaryContainer.innerHTML = '';
        return;
    }
    
    let subtotal = 0;
    const cartItems = cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return '';
        
        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;
        const deliveryDays = calculateDeliveryDays(product);
        
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='${product.name.slice(0,10)}';">
                </div>
                <div class="cart-item-info">
                    <h3>${product.name}</h3>
                    <div class="cart-item-details">
                        Color: ${item.color}, Size: ${item.size}<br>
                        🚚 ${deliveryDays} days delivery
                    </div>
                </div>
                <div class="cart-item-price">$${product.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.productId}, '${item.color}', '${item.size}', ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.productId}, '${item.color}', '${item.size}', ${item.quantity + 1})">+</button>
                </div>
                <button class="cart-remove-btn" onclick="removeFromCart(${item.productId}, '${item.color}', '${item.size}')">Remove</button>
            </div>
        `;
    }).join('');
    
    const tax = subtotal * 0.08; // 8% tax
    const shipping = subtotal > 100 ? 0 : 10; // Free shipping over $100
    const total = subtotal + tax + shipping;
    
    cartItemsContainer.innerHTML = cartItems;
    
    // Get the address form div that we added to the HTML
    const addressForm = document.getElementById('address-form');
    if (addressForm) {
        addressForm.classList.remove('hidden');
    }

    cartSummaryContainer.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-row">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Tax:</span>
            <span>$${tax.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Shipping:</span>
            <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row summary-total">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
        </div>
        ${addressForm ? addressForm.outerHTML : ''}
        <button class="btn btn--primary btn--full-width" onclick="checkout()">Place Order</button>
    `;
}

async function checkout() {
    if (!currentUser || !currentUser.token) {
        showToast('Please login to checkout', 'error');
        window.location.href = 'login.html';
        return;
    }
    
    const cart = getCart();
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }

    const address = document.getElementById('checkout-address');
    if (!address || !address.value.trim()) {
        showToast('Please enter delivery address', 'error');
        return;
    }

    // Calculate total and prepare cart items
    const products = getProducts();
    const cartItems = cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return null;
        
        return {
            productId: product.id.toString(),
            productName: product.name,
            quantity: item.quantity,
            price: product.price
        };
    }).filter(Boolean);

    const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    // Prepare checkout data
    const checkoutData = {
        address: address.value.trim(),
        cartItems,
        totalAmount
    };

    try {
        const res = await fetch('https://shoomatic-backend.vercel.app/api/checkout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentUser.token}`
            },
            body: JSON.stringify(checkoutData)
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || 'Checkout failed');
        }

        // Clear the cart after successful checkout
        saveCart([]);
        updateCartCount();
        showToast(data.message || 'Checkout successful!', 'success');
        
        // Redirect to home page
        window.location.href = 'home.html';
    } catch (err) {
        showToast(err.message || 'Checkout failed. Please try again.', 'error');
    }
}

// Search functionality - Fix search
function performSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    const query = searchInput.value.trim().toLowerCase();
    console.log('Performing search for:', query);
    
    if (!query) {
        showToast('Please enter a search term', 'info');
        return;
    }
    
    filters.searchQuery = query;
    window.location.href = 'shop.html';
    // Note: renderShopProducts() will be called when shop.html loads
    showToast(`Showing results for "${query}"`, 'info');
}

// Filtering
function initializeFilters() {
    console.log('Initializing filters...');
    
    // Category filters
    const categoryContainer = document.getElementById('category-filters');
    if (categoryContainer) {
        const categories = ['all', 'shoes', 'clothing', 'accessories'];
        categoryContainer.innerHTML = categories.map(cat => `
            <label class="filter-checkbox">
                <input type="radio" name="category" value="${cat}" ${cat === 'all' ? 'checked' : ''} onchange="handleCategoryFilter('${cat}')">
                ${cat.charAt(0).toUpperCase() + cat.slice(1)}
            </label>
        `).join('');
    }
    
    // Color filters
    const colorContainer = document.getElementById('color-filters');
    if (colorContainer) {
        const colors = ['black', 'white', 'red', 'blue', 'gray', 'navy', 'brown', 'tan', 'green'];
        colorContainer.innerHTML = colors.map(color => `
            <div class="color-option" data-color="${color}" onclick="toggleColorFilter('${color}')"></div>
        `).join('');
    }
    
    // Size filters
    const sizeContainer = document.getElementById('size-filters');
    if (sizeContainer) {
        const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '7', '8', '9', '10', '11', '12', 'One Size'];
        sizeContainer.innerHTML = sizes.map(size => `
            <label class="filter-checkbox">
                <input type="checkbox" value="${size}" onchange="handleSizeFilter('${size}', this.checked)">
                ${size}
            </label>
        `).join('');
    }
    
    // Price filters
    const priceContainer = document.getElementById('price-filters');
    if (priceContainer) {
        const priceRanges = [
            {label: 'Under $50', min: 0, max: 50},
            {label: '$50 - $100', min: 50, max: 100},
            {label: '$100 - $200', min: 100, max: 200},
            {label: 'Over $200', min: 200, max: 9999}
        ];
        priceContainer.innerHTML = priceRanges.map((range, index) => `
            <label class="filter-checkbox">
                <input type="radio" name="price" value="${index}" onchange="handlePriceFilter(${range.min}, ${range.max})">
                ${range.label}
            </label>
        `).join('');
    }
}

function handleCategoryFilter(category) {
    filters.category = category;
    renderShopProducts();
}

function toggleColorFilter(color) {
    const colorOption = document.querySelector(`[data-color="${color}"]`);
    if (!colorOption) return;
    
    if (filters.colors.includes(color)) {
        filters.colors = filters.colors.filter(c => c !== color);
        colorOption.classList.remove('selected');
    } else {
        filters.colors.push(color);
        colorOption.classList.add('selected');
    }
    renderShopProducts();
}

function handleSizeFilter(size, checked) {
    if (checked) {
        filters.sizes.push(size);
    } else {
        filters.sizes = filters.sizes.filter(s => s !== size);
    }
    renderShopProducts();
}

function handlePriceFilter(min, max) {
    filters.priceRange = {min, max};
    renderShopProducts();
}

function handleDeliveryFilter() {
    const select = document.getElementById('delivery-filter');
    if (select) {
        filters.deliveryDays = select.value ? parseInt(select.value) : null;
        renderShopProducts();
    }
}

function clearAllFilters() {
    filters = {
        category: 'all',
        colors: [],
        sizes: [],
        priceRange: null,
        deliveryDays: null,
        searchQuery: ''
    };
    
    // Reset form elements
    const categoryAll = document.querySelector('input[name="category"][value="all"]');
    if (categoryAll) categoryAll.checked = true;
    
    document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('selected'));
    document.querySelectorAll('input[name="price"]').forEach(radio => radio.checked = false);
    document.querySelectorAll('#size-filters input[type="checkbox"]').forEach(cb => cb.checked = false);
    
    const deliveryFilter = document.getElementById('delivery-filter');
    if (deliveryFilter) deliveryFilter.value = '';
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    
    renderShopProducts();
    showToast('All filters cleared', 'info');
}

function handleSort() {
    renderShopProducts();
}

function getFilteredProducts() {
    let products = getProducts();
    
    // Search filter
    if (filters.searchQuery) {
        products = products.filter(p => 
            p.name.toLowerCase().includes(filters.searchQuery) ||
            p.description.toLowerCase().includes(filters.searchQuery) ||
            p.category.toLowerCase().includes(filters.searchQuery)
        );
    }
    
    // Category filter
    if (filters.category !== 'all') {
        products = products.filter(p => p.category === filters.category);
    }
    
    // Color filter
    if (filters.colors.length > 0) {
        products = products.filter(p => 
            p.colors.some(color => filters.colors.includes(color))
        );
    }
    
    // Size filter
    if (filters.sizes.length > 0) {
        products = products.filter(p => 
            p.sizes.some(size => filters.sizes.includes(size))
        );
    }
    
    // Price filter
    if (filters.priceRange) {
        products = products.filter(p => 
            p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
        );
    }
    
    // Delivery filter
    if (filters.deliveryDays) {
        products = products.filter(p => 
            calculateDeliveryDays(p) <= filters.deliveryDays
        );
    }
    
    // Sorting
    const sortSelect = document.getElementById('sort-select');
    const sortValue = sortSelect?.value || 'name';
    
    switch(sortValue) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            products.sort((a, b) => b.rating - a.rating);
            break;
        default:
            products.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    return products;
}

// Delivery calculation
function calculateDeliveryDays(product) {
    // Simple distance calculation (in reality, you'd use actual geolocation)
    // For demo, we'll use random distance based on product ID
    const distance = (product.id * 37) % 400; // Simulate distance 0-400km
    
    if (distance <= 100) return 2;
    if (distance <= 200) return 3;
    if (distance <= 300) return 4;
    return 5;
}

// Admin functionality
function switchAdminTab(tabName) {
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.admin-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
    const activePanel = document.getElementById(`admin-${tabName}`);
    
    if (activeTab) activeTab.classList.add('active');
    if (activePanel) activePanel.classList.add('active');
    
    switch(tabName) {
        case 'products':
            renderAdminProducts();
            break;
        case 'orders':
            renderAdminOrders();
            break;
        case 'analytics':
            renderAdminAnalytics();
            break;
    }
}

function renderAdminDashboard() {
    renderAdminProducts();
}

function renderAdminProducts() {
    const products = getProducts();
    const container = document.getElementById('admin-products-grid');
    if (!container) return;
    
    container.innerHTML = products.map(product => `
        <div class="admin-product-card">
            <h4>${product.name}</h4>
            <p>Price: $${product.price.toFixed(2)}</p>
            <p>Stock: ${product.stock}</p>
            <p>Category: ${product.category}</p>
            <div class="admin-product-actions">
                <button class="btn btn--sm btn--secondary" onclick="editProduct(${JSON.stringify(product.id)})">Edit</button>
                <button class="btn btn--sm btn--outline" onclick="deleteProduct(${JSON.stringify(product.id)})">Delete</button>
            </div>
        </div>
    `).join('');
}

function setupColorImageFields() {
    const container = document.getElementById('color-image-fields');
    if (!container) return;
    const colors = (document.getElementById('product-colors').value || '').split(',').map(c => c.trim()).filter(Boolean);
    container.innerHTML = colors.map(color => `
        <div class="form-group">
            <label class="form-label">Images for ${color}</label>
            <input type="file" class="form-control" accept="image/*" multiple id="images_${color}">
        </div>
    `).join('');
}

async function handleAddProductBackend(e) {
    e.preventDefault();
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const description = document.getElementById('product-description').value;
    const category = document.getElementById('product-category').value;
    const subcategory = document.getElementById('product-subcategory').value;
    const colors = document.getElementById('product-colors').value.split(',').map(c => c.trim());
    const sizes = document.getElementById('product-sizes').value.split(',').map(s => s.trim());
    const stock = parseInt(document.getElementById('product-stock').value);
    const rating = parseFloat(document.getElementById('product-rating').value);
    const form = new FormData();
    form.append('name', name);
    form.append('price', String(price));
    form.append('description', description);
    form.append('type', category);
    form.append('subcategory', subcategory);
    form.append('color', colors.join(','));
    form.append('size', sizes.join(','));
    form.append('stock', String(stock));
    form.append('rating', String(rating));
    const imagesInput = document.getElementById('product-images');
    if (imagesInput && imagesInput.files) {
        Array.from(imagesInput.files).forEach(f => form.append('images', f));
    }
    colors.forEach(color => {
        const input = document.getElementById(`images_${color}`);
        if (input && input.files) {
            Array.from(input.files).forEach(f => form.append(`images_${color}`, f));
        }
    });
    try {
        console.log(form)
        const res = await fetch(`${API_BASE}/api/products`, { method: 'POST', body: form });
        if (!res.ok) throw new Error('failed');
        await syncProductsFromBackend();
        closeModal('add-product-modal');
        renderAdminProducts();
        renderShopProducts();
        renderFeaturedProducts();
        renderHomePageProducts();
        showToast('Product added successfully!', 'success');
        document.getElementById('add-product-form').reset();
        setupColorImageFields();
    } catch (err) {
        showToast('Failed to add product', 'error');
    }
}

async function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
        const res = await fetch(`${API_BASE}/api/products/${productId}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('failed');
        await syncProductsFromBackend();
        renderAdminProducts();
        renderShopProducts();
        renderFeaturedProducts();
        renderHomePageProducts();
        showToast('Product deleted successfully!', 'success');
    } catch (e) {
        showToast('Failed to delete product', 'error');
    }
}

async function editProduct(productId) {
    // Simple prompt-based edit for now
    const products = getProducts();
    const p = products.find(pp => String(pp.id) === String(productId));
    if (!p) return;
    const name = prompt('Name', p.name);
    if (name === null) return; // cancel
    const price = parseFloat(prompt('Price', String(p.price)) || String(p.price));
    const description = prompt('Description', p.description);
    const stock = parseInt(prompt('Stock', String(p.stock)) || String(p.stock));
    const form = new FormData();
    form.append('name', name);
    form.append('price', String(price));
    form.append('description', description);
    form.append('stock', String(stock));
    try {
        const res = await fetch(`${API_BASE}/api/products/${productId}`, { method: 'PUT', body: form });
        if (!res.ok) throw new Error('failed');
        await syncProductsFromBackend();
        renderAdminProducts();
        renderShopProducts();
        renderFeaturedProducts();
        renderHomePageProducts();
        showToast('Product updated', 'success');
    } catch (e) { showToast('Failed to update product', 'error'); }
}

function renderAdminOrders() {
    const container = document.getElementById('orders-list');
    if (container) {
        container.innerHTML = '<div class="empty-state"><h3>No orders yet</h3><p>Orders will appear here when customers make purchases</p></div>';
    }
}

function renderAdminAnalytics() {
    setTimeout(() => {
        // Sales chart
        const salesCanvas = document.getElementById('sales-chart');
        if (salesCanvas) {
            const salesCtx = salesCanvas.getContext('2d');
            new Chart(salesCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Sales ($)',
                        data: [1200, 1900, 3000, 5000, 2300, 3200],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
        
        // Category chart
        const categoryCanvas = document.getElementById('category-chart');
        if (categoryCanvas) {
            const categoryCtx = categoryCanvas.getContext('2d');
            new Chart(categoryCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Shoes', 'Clothing', 'Accessories'],
                    datasets: [{
                        data: [40, 35, 25],
                        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }
    }, 500);
}

// Messages (admin)
async function fetchMessages() {
    try {
        const res = await fetch(`${API_BASE}/api/messages`);
        const list = await res.json();
        const target = document.getElementById('messages-list');
        if (target) {
            target.innerHTML = (list || []).map(m => `
                <div class="card" style="margin-bottom: 12px;">
                    <div class="card__body">
                        <strong>${m.subject || 'Message'}</strong><br>
                        From: ${m.name} &lt;${m.email}&gt; • ${new Date(m.createdAt).toLocaleString()}<br>
                        <p>${m.message}</p>
                    </div>
                </div>
            `).join('');
        }
    } catch (e) {}
}

// About content
async function loadAboutContent() {
    try {
        const res = await fetch(`${API_BASE}/api/about`);
        const data = await res.json();
        const view = document.getElementById('about-content');
        if (view) view.textContent = data.content || '';
    } catch (e) {
        const view = document.getElementById('about-content');
        if (view) view.textContent = '';
    }
}

async function loadAboutContentToEditor() {
    try {
        const res = await fetch(`${API_BASE}/api/about`);
        const data = await res.json();
        const area = document.getElementById('about-editor');
        if (area) area.value = data.content || '';
    } catch (e) {}
}

async function saveAboutContent() {
    const area = document.getElementById('about-editor');
    if (!area) return;
    try {
        const res = await fetch(`${API_BASE}/api/about`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: area.value }) });
        if (!res.ok) throw new Error('failed');
        showToast('About content saved', 'success');
        loadAboutContent();
    } catch (e) { showToast('Failed to save About', 'error'); }
}

// Reviews
async function loadReviews(productId) {
    try {
        const res = await fetch(`${API_BASE}/api/products/${productId}/reviews`);
        const list = await res.json();
        const target = document.getElementById('reviews-list');
        if (target) {
            if (!list.length) { target.innerHTML = '<div class="empty-state">No reviews yet</div>'; return; }
            target.innerHTML = list.map(r => `
                <div class="card" style="margin-bottom: 12px;">
                    <div class="card__body">
                        <strong>${r.name}</strong> • ${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}<br>
                        <small>${new Date(r.createdAt).toLocaleString()}</small>
                        <p>${r.comment}</p>
                    </div>
                </div>
            `).join('');
        }
    } catch (e) {}
}

async function submitReview(e) {
    e.preventDefault();
    if (!currentProduct) return;
    const name = document.getElementById('review-name').value.trim();
    const rating = parseInt(document.getElementById('review-rating').value);
    const comment = document.getElementById('review-comment').value.trim();
    try {
        const res = await fetch(`${API_BASE}/api/products/${currentProduct.id}/reviews`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, rating, comment, userId: currentUser?.id || null })
        });
        if (!res.ok) throw new Error('failed');
        document.getElementById('review-form').reset();
        loadReviews(currentProduct.id);
        showToast('Review submitted', 'success');
    } catch (e) { showToast('Failed to submit review', 'error'); }
}

// SSE analytics
let analyticsEventSource;
function startAnalyticsStream() {
    if (analyticsEventSource) return;
    try {
        analyticsEventSource = new EventSource(`${API_BASE}/api/analytics/stream`);
        analyticsEventSource.onmessage = (ev) => {
            // Placeholder: could parse metrics and update charts
        };
    } catch (e) {}
}

// Profile management
function renderProfile() {
    const container = document.getElementById('profile-content');
    if (!container || !currentUser) return;
    
    container.innerHTML = `
        <h2>Profile Information</h2>
        <div class="form-group">
            <label class="form-label">Email:</label>
            <p>${currentUser.email}</p>
        </div>
        <div class="form-group">
            <label class="form-label">Role:</label>
            <p>${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}</p>
        </div>
        <div class="form-actions" style="margin-top: 2rem;">
            <button class="btn btn--primary btn--full-width" onclick="logout()">Logout</button>
        </div>
    `;
}

// Contact form
async function handleContactForm(e) {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    try {
        const res = await fetch('https://shoomatic-backend.vercel.app/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
        });

        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.message || 'Failed to send message');
        }

        showToast(data.message || 'Message sent successfully!', 'success');
        document.getElementById('contact-form').reset();
    } catch (err) {
        showToast(err.message || 'Failed to send message. Please try again.', 'error');
    }
}

// Modal management
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Toast notifications
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentNode) {
            toast.remove();
        }
    }, 3000);
}

// Global functions for HTML onclick handlers
window.showPage = showPage;
window.showProductDetails = showProductDetails;
window.loadProductDetails = loadProductDetails;
window.quickAddToCart = quickAddToCart;
window.selectOption = selectOption;
window.changeQuantity = changeQuantity;
window.addToCartFromDetails = addToCartFromDetails;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.checkout = checkout;
window.handleCategoryFilter = handleCategoryFilter;
window.toggleColorFilter = toggleColorFilter;
window.handleSizeFilter = handleSizeFilter;
window.handlePriceFilter = handlePriceFilter;
window.closeModal = closeModal;
window.deleteProduct = deleteProduct;
window.editProduct = editProduct;
window.logout = logout;
window.saveAboutContent = saveAboutContent;
window.saveAdminAddress = saveAdminAddress;

// About page admin functions
function loadAboutDataToAdmin() {
    const aboutData = JSON.parse(localStorage.getItem('aboutPageData') || '{}');
    
    // Load story data
    document.getElementById('story-title').value = aboutData.storyTitle || 'Our Story';
    document.getElementById('story-image').value = aboutData.storyImage || '';
    document.getElementById('story-paragraph1').value = aboutData.storyParagraph1 || 'Founded in 2020, Shoomatic began as a vision to revolutionize the footwear industry by combining cutting-edge technology with timeless craftsmanship. What started as a small startup has grown into a trusted brand serving customers worldwide.';
    document.getElementById('story-paragraph2').value = aboutData.storyParagraph2 || 'We believe that great shoes are more than just accessories – they\'re companions on life\'s journey. Every pair we create is designed with precision, tested for durability, and crafted with passion.';
    
    // Load statistics
    document.getElementById('stat-customers').value = aboutData.statCustomers || '50K+';
    document.getElementById('stat-products').value = aboutData.statProducts || '200+';
    document.getElementById('stat-countries').value = aboutData.statCountries || '15+';
    
    // Load team data
    const teamData = aboutData.team || [
        { name: 'Sarah Johnson', role: 'CEO & Founder', image: 'img/team/ceo.jpg', initials: 'SJ', bio: 'With 15 years in fashion retail, Sarah founded Shoomatic to bring innovative footwear to everyone.' },
        { name: 'Michael Chen', role: 'Head of Design', image: 'img/team/cto.jpg', initials: 'MC', bio: 'Michael leads our design team, creating shoes that perfectly blend style with functionality.' },
        { name: 'Emily Rodriguez', role: 'Customer Experience Manager', image: 'img/team/cmo.jpg', initials: 'ER', bio: 'Emily ensures every customer has an exceptional experience with our products and services.' }
    ];
    
    teamData.forEach((member, index) => {
        const i = index + 1;
        document.getElementById(`team${i}-name`).value = member.name;
        document.getElementById(`team${i}-role`).value = member.role;
        document.getElementById(`team${i}-image`).value = member.image;
        document.getElementById(`team${i}-initials`).value = member.initials;
        document.getElementById(`team${i}-bio`).value = member.bio;
    });
    
    // Load mission, vision, values
    document.getElementById('mission-text').value = aboutData.mission || 'To provide high-quality, comfortable, and stylish footwear that empowers people to step confidently into their daily adventures while maintaining sustainable and ethical business practices.';
    document.getElementById('vision-text').value = aboutData.vision || 'To become the world\'s most trusted footwear brand, known for innovation, quality, and customer satisfaction, while making a positive impact on communities and the environment.';
    document.getElementById('values-text').value = aboutData.values || 'Quality craftsmanship, customer-first approach, sustainable practices, innovation in design, and building lasting relationships with our community of shoe enthusiasts.';
}

function saveAboutPageContent() {
    const aboutData = {
        storyTitle: document.getElementById('story-title').value,
        storyImage: document.getElementById('story-image').value,
        storyParagraph1: document.getElementById('story-paragraph1').value,
        storyParagraph2: document.getElementById('story-paragraph2').value,
        statCustomers: document.getElementById('stat-customers').value,
        statProducts: document.getElementById('stat-products').value,
        statCountries: document.getElementById('stat-countries').value,
        team: [
            {
                name: document.getElementById('team1-name').value,
                role: document.getElementById('team1-role').value,
                image: document.getElementById('team1-image').value,
                initials: document.getElementById('team1-initials').value,
                bio: document.getElementById('team1-bio').value
            },
            {
                name: document.getElementById('team2-name').value,
                role: document.getElementById('team2-role').value,
                image: document.getElementById('team2-image').value,
                initials: document.getElementById('team2-initials').value,
                bio: document.getElementById('team2-bio').value
            },
        ],
        mission: document.getElementById('mission-text').value,
        vision: document.getElementById('vision-text').value,
        values: document.getElementById('values-text').value
    };
    
    localStorage.setItem('aboutPageData', JSON.stringify(aboutData));
    updateAboutPageContent();
    showToast('About page content saved successfully!', 'success');
}

function updateAboutPageContent() {
    const aboutData = JSON.parse(localStorage.getItem('aboutPageData') || '{}');
    
    // Update story section if on about page
    const storyContent = document.querySelector('.story-content');
    if (storyContent) {
        const storyTitle = storyContent.querySelector('h2');
        if (storyTitle) storyTitle.textContent = aboutData.storyTitle || 'Our Story';
        
        const paragraphs = storyContent.querySelectorAll('p');
        if (paragraphs[0]) paragraphs[0].textContent = aboutData.storyParagraph1 || '';
        if (paragraphs[1]) paragraphs[1].textContent = aboutData.storyParagraph2 || '';
        
        // Update statistics
        const stats = storyContent.querySelectorAll('.stat h3');
        if (stats[0]) stats[0].textContent = aboutData.statCustomers || '50K+';
        if (stats[1]) stats[1].textContent = aboutData.statProducts || '200+';
        if (stats[2]) stats[2].textContent = aboutData.statCountries || '15+';
    }
    
    // Update story image
    const storyImage = document.querySelector('.story-image img');
    if (storyImage && aboutData.storyImage) {
        storyImage.src = aboutData.storyImage;
    }
    
    // Update team members
    const teamMembers = document.querySelectorAll('.team-member');
    if (aboutData.team && teamMembers.length >= 3) {
        aboutData.team.forEach((member, index) => {
            if (teamMembers[index]) {
                const nameEl = teamMembers[index].querySelector('h4');
                const roleEl = teamMembers[index].querySelector('.member-role');
                const bioEl = teamMembers[index].querySelector('.member-bio');
                const imageEl = teamMembers[index].querySelector('.member-image img');
                const placeholderEl = teamMembers[index].querySelector('.member-placeholder');
                
                if (nameEl) nameEl.textContent = member.name;
                if (roleEl) roleEl.textContent = member.role;
                if (bioEl) bioEl.textContent = member.bio;
                
                if (imageEl && member.image) {
                    imageEl.src = member.image;
                    imageEl.alt = member.name;
                }
                
                if (placeholderEl) {
                    placeholderEl.textContent = member.initials;
                }
            }
        });
    }
    
    // Update mission, vision, values
    const missionCards = document.querySelectorAll('.mission-card p');
    if (missionCards[0]) missionCards[0].textContent = aboutData.mission || '';
    if (missionCards[1]) missionCards[1].textContent = aboutData.vision || '';
    if (missionCards[2]) missionCards[2].textContent = aboutData.values || '';
}

function previewAboutChanges() {
    updateAboutPageContent();
    showToast('Preview updated! Check the About page to see changes.', 'info');
}

// Add event listeners for admin about functions
document.addEventListener('DOMContentLoaded', function() {
    const saveAboutBtn = document.getElementById('save-about-content');
    const previewBtn = document.getElementById('preview-about');
    
    if (saveAboutBtn) {
        saveAboutBtn.addEventListener('click', saveAboutPageContent);
    }
    if (previewBtn) {
        previewBtn.addEventListener('click', previewAboutChanges);
    }
    
    // Load data when admin panel is opened
    setTimeout(() => {
        if (document.getElementById('story-title')) {
            loadAboutDataToAdmin();
        }
    }, 1000);
});

// Make functions globally available
window.saveAboutPageContent = saveAboutPageContent;
window.previewAboutChanges = previewAboutChanges;
window.loadAboutDataToAdmin = loadAboutDataToAdmin;

// Profile Management Functions
let isEditingProfile = false;

function loadUserProfile() {
    const userData = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const profileData = JSON.parse(localStorage.getItem('userProfile') || '{}');
    
    // Merge user data with profile data
    const profile = {
        name: userData.name || profileData.name || 'John Doe',
        email: userData.email || profileData.email || 'john.doe@example.com',
        phone: profileData.phone || '+1 234 567 8900',
        dob: profileData.dob || '1990-01-15',
        address: profileData.address || '123 Main Street',
        city: profileData.city || 'New York',
        state: profileData.state || 'NY',
        zip: profileData.zip || '10001',
        country: profileData.country || 'US',
        profileImage: profileData.profileImage || 'img/default-avatar.jpg',
        ordersCount: profileData.ordersCount || 12,
        wishlistCount: profileData.wishlistCount || 8,
        reviewsCount: profileData.reviewsCount || 5,
        emailNotifications: profileData.emailNotifications !== false,
        smsNotifications: profileData.smsNotifications || false,
        marketingNotifications: profileData.marketingNotifications !== false
    };
    
    // Update display elements
    document.getElementById('profile-display-name').textContent = profile.name;
    document.getElementById('profile-display-email').textContent = profile.email;
    document.getElementById('display-name').textContent = profile.name;
    document.getElementById('display-email').textContent = profile.email;
    document.getElementById('display-phone').textContent = profile.phone;
    document.getElementById('display-dob').textContent = formatDate(profile.dob);
    document.getElementById('display-address').textContent = profile.address;
    document.getElementById('display-city').textContent = profile.city;
    document.getElementById('display-state').textContent = profile.state;
    document.getElementById('display-zip').textContent = profile.zip;
    
    // Update profile image
    document.getElementById('profile-image').src = profile.profileImage;
    
    // Update stats
    document.getElementById('orders-count').textContent = profile.ordersCount;
    document.getElementById('wishlist-count').textContent = profile.wishlistCount;
    document.getElementById('reviews-count').textContent = profile.reviewsCount;
    
    // Update settings
    document.getElementById('email-notifications').checked = profile.emailNotifications;
    document.getElementById('sms-notifications').checked = profile.smsNotifications;
    document.getElementById('marketing-notifications').checked = profile.marketingNotifications;
    
    return profile;
}

function formatDate(dateString) {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function toggleEditMode() {
    isEditingProfile = !isEditingProfile;
    
    const displayElements = document.querySelectorAll('.profile-info-grid, .address-info-display');
    const editElements = document.querySelectorAll('.profile-edit-form, .address-edit-form');
    const actionButtons = document.getElementById('profile-actions-bottom');
    const editButton = document.getElementById('edit-profile-btn');
    
    if (isEditingProfile) {
        // Show edit forms, hide display
        displayElements.forEach(el => el.classList.add('hidden'));
        editElements.forEach(el => el.classList.remove('hidden'));
        actionButtons.classList.remove('hidden');
        editButton.textContent = 'Cancel Edit';
        editButton.classList.add('btn-secondary');
        editButton.classList.remove('btn-outline');
        
        // Load current data into edit forms
        loadDataIntoEditForms();
    } else {
        // Show display, hide edit forms
        displayElements.forEach(el => el.classList.remove('hidden'));
        editElements.forEach(el => el.classList.add('hidden'));
        actionButtons.classList.add('hidden');
        editButton.textContent = 'Edit Profile';
        editButton.classList.remove('btn-secondary');
        editButton.classList.add('btn-outline');
    }
}

function loadDataIntoEditForms() {
    const profile = loadUserProfile();
    
    document.getElementById('edit-name').value = profile.name;
    document.getElementById('edit-email').value = profile.email;
    document.getElementById('edit-phone').value = profile.phone;
    document.getElementById('edit-dob').value = profile.dob;
    document.getElementById('edit-address').value = profile.address;
    document.getElementById('edit-city').value = profile.city;
    document.getElementById('edit-state').value = profile.state;
    document.getElementById('edit-zip').value = profile.zip;
    document.getElementById('edit-country').value = profile.country;
}

function saveProfileChanges() {
    // Validate required fields
    const name = document.getElementById('edit-name').value.trim();
    const email = document.getElementById('edit-email').value.trim();
    
    if (!name || !email) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    // Collect form data
    const profileData = {
        name: name,
        email: email,
        phone: document.getElementById('edit-phone').value.trim(),
        dob: document.getElementById('edit-dob').value,
        address: document.getElementById('edit-address').value.trim(),
        city: document.getElementById('edit-city').value.trim(),
        state: document.getElementById('edit-state').value.trim(),
        zip: document.getElementById('edit-zip').value.trim(),
        country: document.getElementById('edit-country').value,
        emailNotifications: document.getElementById('email-notifications').checked,
        smsNotifications: document.getElementById('sms-notifications').checked,
        marketingNotifications: document.getElementById('marketing-notifications').checked
    };
    
    // Get existing profile data to preserve other fields
    const existingProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    const updatedProfile = { ...existingProfile, ...profileData };
    
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    
    // Update current user data if needed
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (currentUser.name !== name || currentUser.email !== email) {
        currentUser.name = name;
        currentUser.email = email;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
    
    // Reload profile display
    loadUserProfile();
    
    // Exit edit mode
    toggleEditMode();
    
    showToast('Profile updated successfully!', 'success');
}

function handleProfileImageChange(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file', 'error');
        return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showToast('Image size should be less than 5MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageUrl = e.target.result;
        
        // Update profile image
        document.getElementById('profile-image').src = imageUrl;
        
        // Save to profile data
        const profileData = JSON.parse(localStorage.getItem('userProfile') || '{}');
        profileData.profileImage = imageUrl;
        localStorage.setItem('userProfile', JSON.stringify(profileData));
        
        showToast('Profile image updated successfully!', 'success');
    };
    
    reader.readAsDataURL(file);
}

function confirmLogout() {
    document.getElementById('logout-modal').classList.remove('hidden');
}

function performLogout() {
    // Clear user session data
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isLoggedIn');
    
    // Show success message
    showToast('Logged out successfully!', 'success');
    
    // Close modal
    closeModal('logout-modal');
    
    // Redirect to login page after a short delay
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

// Event listeners for profile page
document.addEventListener('DOMContentLoaded', function() {
    // Load profile data when page loads
    if (document.getElementById('profile-page')) {
        loadUserProfile();
    }
    
    // Edit profile button
    const editBtn = document.getElementById('edit-profile-btn');
    if (editBtn) {
        editBtn.addEventListener('click', toggleEditMode);
    }
    
    // Save profile button
    const saveBtn = document.getElementById('save-profile-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', saveProfileChanges);
    }
    
    // Cancel edit button
    const cancelBtn = document.getElementById('cancel-edit-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', toggleEditMode);
    }
    
    // Profile image upload
    const imageInput = document.getElementById('profile-image-input');
    const imageOverlay = document.getElementById('image-overlay');
    const profileImage = document.getElementById('profile-image');
    
    if (imageInput && imageOverlay && profileImage) {
        imageOverlay.addEventListener('click', () => imageInput.click());
        profileImage.addEventListener('click', () => imageInput.click());
        imageInput.addEventListener('change', handleProfileImageChange);
    }
    
    // Settings toggles - save changes in real-time
    const settingsToggles = document.querySelectorAll('.toggle-switch input');
    settingsToggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const profileData = JSON.parse(localStorage.getItem('userProfile') || '{}');
            profileData[this.id.replace('-', '')] = this.checked;
            localStorage.setItem('userProfile', JSON.stringify(profileData));
            
            const settingName = this.id.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
            showToast(`${settingName} ${this.checked ? 'enabled' : 'disabled'}`, 'info');
        });
    });
});

// Make profile functions globally available
window.confirmLogout = confirmLogout;
window.performLogout = performLogout;
window.loadUserProfile = loadUserProfile;
window.toggleEditMode = toggleEditMode;
window.saveProfileChanges = saveProfileChanges;

// Enhanced Admin Functions
let colorIndex = 0;
let productPreviewModal = null;

// Product Form Management
function showProductForm() {
    document.getElementById('product-form-section').classList.remove('hidden');
    document.getElementById('add-product-btn').textContent = 'Cancel';
    document.getElementById('add-product-btn').onclick = hideProductForm;
}

function hideProductForm() {
    document.getElementById('product-form-section').classList.add('hidden');
    document.getElementById('add-product-btn').textContent = 'Add New Product';
    document.getElementById('add-product-btn').onclick = showProductForm;
    document.getElementById('product-form').reset();
    resetColorManagement();
}

function resetColorManagement() {
    const colorManagement = document.getElementById('color-management');
    colorManagement.innerHTML = `
        <div class="color-item" data-color-index="0">
            <div class="color-header">
                <input type="text" class="color-name" placeholder="Color name (e.g., Red)" required>
                <button type="button" class="btn btn-sm btn-danger remove-color" style="display: none;">Remove</button>
            </div>
            <div class="color-image-upload">
                <input type="file" class="color-image-input" accept="image/*" style="display: none;">
                <div class="image-upload-area" onclick="this.previousElementSibling.click()">
                    <div class="upload-placeholder">
                        <span>📷 Click to upload image for this color</span>
                    </div>
                    <img class="color-preview-image" style="display: none;" alt="Color preview">
                </div>
            </div>
        </div>
    `;
    colorIndex = 0;
    setupColorEventListeners();
}

function addColorOption() {
    colorIndex++;
    const colorManagement = document.getElementById('color-management');
    const newColorItem = document.createElement('div');
    newColorItem.className = 'color-item';
    newColorItem.setAttribute('data-color-index', colorIndex);
    
    newColorItem.innerHTML = `
        <div class="color-header">
            <input type="text" class="color-name" placeholder="Color name (e.g., Blue)" required>
            <button type="button" class="btn btn-sm btn-danger remove-color">Remove</button>
        </div>
        <div class="color-image-upload">
            <input type="file" class="color-image-input" accept="image/*" style="display: none;">
            <div class="image-upload-area" onclick="this.previousElementSibling.click()">
                <div class="upload-placeholder">
                    <span>📷 Click to upload image for this color</span>
                </div>
                <img class="color-preview-image" style="display: none;" alt="Color preview">
            </div>
        </div>
    `;
    
    colorManagement.appendChild(newColorItem);
    setupColorEventListeners();
    
    // Show remove buttons for all items except first
    const removeButtons = document.querySelectorAll('.remove-color');
    removeButtons.forEach((btn, index) => {
        if (index > 0) btn.style.display = 'block';
    });
}

function removeColorOption(colorItem) {
    colorItem.remove();
    
    // Hide remove button for first item if it's the only one
    const colorItems = document.querySelectorAll('.color-item');
    if (colorItems.length === 1) {
        colorItems[0].querySelector('.remove-color').style.display = 'none';
    }
}

function setupColorEventListeners() {
    // Color image uploads
    document.querySelectorAll('.color-image-input').forEach(input => {
        input.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const preview = input.parentElement.querySelector('.color-preview-image');
                    const placeholder = input.parentElement.querySelector('.upload-placeholder');
                    
                    preview.src = e.target.result;
                    preview.style.display = 'block';
                    placeholder.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        };
    });
    
    // Remove color buttons
    document.querySelectorAll('.remove-color').forEach(btn => {
        btn.onclick = function() {
            removeColorOption(this.closest('.color-item'));
        };
    });
}

function previewProduct() {
    const formData = collectProductFormData();
    if (!formData) return;
    
    showProductPreview(formData);
}

function collectProductFormData() {
    const name = document.getElementById('product-name').value.trim();
    const price = parseFloat(document.getElementById('product-price').value);
    const category = document.getElementById('product-category').value;
    const stock = parseInt(document.getElementById('product-stock').value);
    const description = document.getElementById('product-description').value.trim();
    
    if (!name || !price || !category || !stock || !description) {
        showToast('Please fill in all required fields', 'error');
        return null;
    }
    
    // Collect colors and images
    const colors = [];
    document.querySelectorAll('.color-item').forEach(item => {
        const colorName = item.querySelector('.color-name').value.trim();
        const imagePreview = item.querySelector('.color-preview-image');
        
        if (colorName && imagePreview.src && imagePreview.style.display !== 'none') {
            colors.push({
                name: colorName,
                image: imagePreview.src
            });
        }
    });
    
    if (colors.length === 0) {
        showToast('Please add at least one color with an image', 'error');
        return null;
    }
    
    // Collect sizes
    const sizes = [];
    document.querySelectorAll('.size-checkbox input:checked').forEach(checkbox => {
        sizes.push(checkbox.value);
    });
    
    if (sizes.length === 0) {
        showToast('Please select at least one size', 'error');
        return null;
    }
    
    return {
        name,
        price,
        category,
        stock,
        description,
        colors,
        sizes
    };
}

function showProductPreview(productData) {
    const modal = document.createElement('div');
    modal.className = 'product-preview-modal';
    modal.innerHTML = `
        <div class="product-preview-content">
            <button class="preview-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            <h2>Product Preview</h2>
            <div class="preview-product-card">
                <div class="preview-images">
                    <img class="preview-main-image" src="${productData.colors[0].image}" alt="${productData.name}">
                    <div class="preview-color-options">
                        ${productData.colors.map((color, index) => `
                            <img class="preview-color-option ${index === 0 ? 'active' : ''}" 
                                 src="${color.image}" 
                                 alt="${color.name}"
                                 onclick="changePreviewImage('${color.image}', this)">
                        `).join('')}
                    </div>
                </div>
                <div class="preview-details">
                    <h3>${productData.name}</h3>
                    <p class="preview-price">$${productData.price.toFixed(2)}</p>
                    <p class="preview-description">${productData.description}</p>
                    <div class="preview-colors">
                        <h4>Available Colors:</h4>
                        <p>${productData.colors.map(c => c.name).join(', ')}</p>
                    </div>
                    <div class="preview-sizes">
                        <h4>Available Sizes:</h4>
                        <p>${productData.sizes.join(', ')}</p>
                    </div>
                    <div class="preview-stock">
                        <h4>Stock:</h4>
                        <p>${productData.stock} items available</p>
                    </div>
                    <div class="preview-category">
                        <h4>Category:</h4>
                        <p>${productData.category.charAt(0).toUpperCase() + productData.category.slice(1)}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    productPreviewModal = modal;
}

function changePreviewImage(imageSrc, element) {
    document.querySelector('.preview-main-image').src = imageSrc;
    document.querySelectorAll('.preview-color-option').forEach(opt => opt.classList.remove('active'));
    element.classList.add('active');
}

// Enhanced Product Form Submission
async function handleEnhancedProductSubmission(e) {
    e.preventDefault();
    
    const productData = collectProductFormData();
    if (!productData) return;
    
    try {
        // Generate unique ID
        const productId = Date.now();
        
        // Create product object
        const product = {
            id: productId,
            name: productData.name,
            price: productData.price,
            category: productData.category,
            subcategory: productData.category,
            description: productData.description,
            colors: productData.colors.map(c => c.name),
            sizes: productData.sizes,
            image: productData.colors[0].image, // Main image
            images: productData.colors.reduce((acc, color) => {
                acc[color.name] = color.image;
                return acc;
            }, {}),
            stock: productData.stock,
            rating: 0,
            adminLocation: {lat: 40.7128, lng: -74.0060}
        };
        
        // Save to localStorage
        const existingProducts = JSON.parse(localStorage.getItem('products') || '[]');
        existingProducts.push(product);
        localStorage.setItem('products', JSON.stringify(existingProducts));
        
        showToast('Product added successfully!', 'success');
        hideProductForm();
        loadAdminProducts(); // Refresh product list
        triggerProductUpdate(); // Trigger real-time update
        
    } catch (error) {
        showToast('Failed to add product', 'error');
        console.error('Product submission error:', error);
    }
}

// Sample Orders Data
function generateSampleOrders() {
    const sampleOrders = [
        {
            id: 'ORD-001',
            customer: 'John Smith',
            email: 'john@example.com',
            date: new Date(Date.now() - 86400000).toISOString(),
            items: [
                { name: 'Sport Boots Premium', quantity: 1, price: 92.00 }
            ],
            total: 92.00,
            status: 'delivered'
        },
        {
            id: 'ORD-002',
            customer: 'Sarah Johnson',
            email: 'sarah@example.com',
            date: new Date(Date.now() - 172800000).toISOString(),
            items: [
                { name: 'Classic Sneakers', quantity: 2, price: 75.00 }
            ],
            total: 150.00,
            status: 'shipped'
        },
        {
            id: 'ORD-003',
            customer: 'Mike Wilson',
            email: 'mike@example.com',
            date: new Date().toISOString(),
            items: [
                { name: 'Luxury Watch', quantity: 1, price: 299.00 }
            ],
            total: 299.00,
            status: 'pending'
        }
    ];
    
    localStorage.setItem('adminOrders', JSON.stringify(sampleOrders));
    return sampleOrders;
}

function loadAdminOrders() {
    let orders = JSON.parse(localStorage.getItem('adminOrders') || '[]');
    if (orders.length === 0) {
        orders = generateSampleOrders();
    }
    
    // Update stats
    document.getElementById('total-orders').textContent = orders.length;
    document.getElementById('pending-orders').textContent = orders.filter(o => o.status === 'pending').length;
    document.getElementById('total-revenue').textContent = `$${orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}`;
    document.getElementById('avg-order-value').textContent = `$${(orders.reduce((sum, o) => sum + o.total, 0) / orders.length || 0).toFixed(2)}`;
    
    // Populate orders table
    const tbody = document.getElementById('orders-table-body');
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td><strong>${order.id}</strong></td>
            <td>
                <div>${order.customer}</div>
                <small>${order.email}</small>
            </td>
            <td>${new Date(order.date).toLocaleDateString()}</td>
            <td>${order.items.length} item(s)</td>
            <td><strong>$${order.total.toFixed(2)}</strong></td>
            <td>
                <span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
            </td>
            <td>
                <select class="form-control" onchange="updateOrderStatus('${order.id}', this.value)">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
        </tr>
    `).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const orders = JSON.parse(localStorage.getItem('adminOrders') || '[]');
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        localStorage.setItem('adminOrders', JSON.stringify(orders));
        showToast(`Order ${orderId} status updated to ${newStatus}`, 'success');
        loadAdminOrders(); // Refresh the display
    }
}

// Sample Messages Data
function generateSampleMessages() {
    const sampleMessages = [
        {
            id: 'MSG-001',
            name: 'Alice Cooper',
            email: 'alice@example.com',
            subject: 'Product Inquiry',
            message: 'Hi, I\'m interested in the Sport Boots Premium. Do you have them in size 9?',
            date: new Date().toISOString(),
            status: 'unread'
        },
        {
            id: 'MSG-002',
            name: 'Bob Johnson',
            email: 'bob@example.com',
            subject: 'Shipping Question',
            message: 'How long does shipping usually take for international orders?',
            date: new Date(Date.now() - 86400000).toISOString(),
            status: 'read'
        },
        {
            id: 'MSG-003',
            name: 'Carol Smith',
            email: 'carol@example.com',
            subject: 'Return Request',
            message: 'I need to return a pair of sneakers I ordered last week. They don\'t fit properly.',
            date: new Date(Date.now() - 172800000).toISOString(),
            status: 'replied'
        }
    ];
    
    localStorage.setItem('adminMessages', JSON.stringify(sampleMessages));
    return sampleMessages;
}

function loadAdminMessages() {
    let messages = JSON.parse(localStorage.getItem('adminMessages') || '[]');
    if (messages.length === 0) {
        messages = generateSampleMessages();
    }
    
    const messagesList = document.getElementById('messages-list');
    messagesList.innerHTML = messages.map(message => `
        <div class="message-item ${message.status}" onclick="showMessageDetail('${message.id}')">
            <div class="message-header-item">
                <strong>${message.name}</strong>
                <span class="message-date">${new Date(message.date).toLocaleDateString()}</span>
            </div>
            <div class="message-subject">${message.subject}</div>
            <div class="message-preview">${message.message.substring(0, 100)}...</div>
            <div class="message-status-indicator ${message.status}"></div>
        </div>
    `).join('');
}

// Admin Tab Management
function initializeAdminTabs() {
    console.log('Initializing admin tabs...');
    
    const tabs = document.querySelectorAll('.admin-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    console.log('Found tabs:', tabs.length);
    console.log('Found tab contents:', tabContents.length);
    
    if (tabs.length === 0) {
        console.error('No admin tabs found!');
        return;
    }
    
    // Force hide all tab contents first
    tabContents.forEach((content, index) => {
        content.style.display = 'none';
        content.classList.remove('active');
        console.log('Hiding tab content:', content.id);
    });
    
    // Show only the first tab (products)
    const firstTab = document.getElementById('products');
    if (firstTab) {
        firstTab.style.display = 'block';
        firstTab.classList.add('active');
        console.log('Showing first tab: products');
    } else {
        console.error('Products tab not found!');
    }
    
    // Add click event listeners to tabs
    tabs.forEach((tab, index) => {
        console.log(`Adding listener to tab ${index}:`, tab.getAttribute('data-tab'));
        
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const targetTab = this.getAttribute('data-tab');
            console.log('Tab clicked:', targetTab);
            
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Hide all tab contents
            tabContents.forEach(content => {
                content.style.display = 'none';
                content.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show corresponding content
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.style.display = 'block';
                targetContent.classList.add('active');
                console.log('Successfully showing tab content:', targetTab);
            } else {
                console.error('Tab content not found for:', targetTab);
                console.log('Available tab content IDs:', Array.from(tabContents).map(c => c.id));
            }
        });
    });
    
    console.log('Admin tabs initialization complete');
}

// Admin Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize admin tabs first
    if (window.location.pathname.includes('admin.html') || document.querySelector('.admin-tab')) {
        console.log('Admin page detected, initializing tabs...');
        setTimeout(() => {
            initializeAdminTabs();
        }, 500);
    }
    
    // Product form events
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) {
        addProductBtn.onclick = showProductForm;
    }
    
    const addColorBtn = document.getElementById('add-color-btn');
    if (addColorBtn) {
        addColorBtn.onclick = addColorOption;
    }
    
    const previewBtn = document.getElementById('preview-product-btn');
    if (previewBtn) {
        previewBtn.onclick = previewProduct;
    }
    
    const cancelBtn = document.getElementById('cancel-product-btn');
    if (cancelBtn) {
        cancelBtn.onclick = hideProductForm;
    }
    
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.onsubmit = handleEnhancedProductSubmission;
    }
    
    // Setup initial color management
    setupColorEventListeners();
    
    // Load admin data when on admin page
    if (window.location.pathname.includes('admin.html')) {
        setTimeout(() => {
            loadAdminOrders();
            loadAdminMessages();
            loadAnalyticsData();
            loadAdminSettings();
            loadAdminReviews();
            loadAboutContent();
            setupAboutImageUploads();
        }, 500);
    }
    
    // Setup real-time updates on all pages
    setupRealTimeUpdates();
});

// Analytics Functions
function generateAnalyticsData() {
    const analyticsData = {
        overview: {
            totalSales: 15420.50,
            totalOrders: 127,
            totalCustomers: 89,
            avgOrderValue: 121.42
        },
        salesData: [
            { month: 'Jan', sales: 2400, orders: 20 },
            { month: 'Feb', sales: 1398, orders: 15 },
            { month: 'Mar', sales: 9800, orders: 35 },
            { month: 'Apr', sales: 3908, orders: 28 },
            { month: 'May', sales: 4800, orders: 42 },
            { month: 'Jun', sales: 3800, orders: 31 }
        ],
        topProducts: [
            { name: 'Sport Boots Premium', sales: 45, revenue: 4140 },
            { name: 'Classic Sneakers', sales: 38, revenue: 2850 },
            { name: 'Luxury Watch', sales: 22, revenue: 6578 },
            { name: 'Casual Shirt', sales: 31, revenue: 1240 },
            { name: 'Denim Jeans', sales: 28, revenue: 2240 }
        ],
        categoryData: [
            { category: 'Footwear', percentage: 45, sales: 6930 },
            { category: 'Clothing', percentage: 30, sales: 4626 },
            { category: 'Accessories', percentage: 25, sales: 3864 }
        ]
    };
    
    localStorage.setItem('analyticsData', JSON.stringify(analyticsData));
    return analyticsData;
}

function loadAnalyticsData() {
    let data = JSON.parse(localStorage.getItem('analyticsData') || 'null');
    if (!data) {
        data = generateAnalyticsData();
    }
    
    // Update overview stats
    document.getElementById('analytics-total-sales').textContent = `$${data.overview.totalSales.toLocaleString()}`;
    document.getElementById('analytics-total-orders').textContent = data.overview.totalOrders;
    document.getElementById('analytics-total-customers').textContent = data.overview.totalCustomers;
    document.getElementById('analytics-avg-order').textContent = `$${data.overview.avgOrderValue}`;
    
    // Update sales chart (simple bar chart simulation)
    const chartContainer = document.getElementById('sales-chart');
    const maxSales = Math.max(...data.salesData.map(d => d.sales));
    
    chartContainer.innerHTML = data.salesData.map(item => `
        <div class="chart-bar">
            <div class="bar" style="height: ${(item.sales / maxSales) * 100}%"></div>
            <span class="bar-label">${item.month}</span>
            <span class="bar-value">$${item.sales.toLocaleString()}</span>
        </div>
    `).join('');
    
    // Update top products
    const topProductsList = document.getElementById('top-products-list');
    topProductsList.innerHTML = data.topProducts.map((product, index) => `
        <div class="top-product-item">
            <span class="product-rank">#${index + 1}</span>
            <div class="product-info">
                <strong>${product.name}</strong>
                <small>${product.sales} units sold</small>
            </div>
            <span class="product-revenue">$${product.revenue.toLocaleString()}</span>
        </div>
    `).join('');
    
    // Update category chart (pie chart simulation)
    const categoryChart = document.getElementById('category-chart');
    categoryChart.innerHTML = data.categoryData.map(cat => `
        <div class="category-item">
            <div class="category-bar">
                <div class="category-fill" style="width: ${cat.percentage}%"></div>
            </div>
            <div class="category-info">
                <span class="category-name">${cat.category}</span>
                <span class="category-percentage">${cat.percentage}%</span>
                <span class="category-sales">$${cat.sales.toLocaleString()}</span>
            </div>
        </div>
    `).join('');
}

// Settings Functions
function loadAdminSettings() {
    const defaultSettings = {
        siteName: 'Shoomatic',
        siteDescription: 'Premium footwear and fashion accessories',
        currency: 'USD',
        taxRate: 8.5,
        shippingFee: 15.00,
        freeShippingThreshold: 100.00,
        emailNotifications: true,
        smsNotifications: false,
        inventoryAlerts: true,
        lowStockThreshold: 10,
        maintenanceMode: false,
        allowGuestCheckout: true,
        requireEmailVerification: false,
        maxOrderQuantity: 10
    };
    
    let settings = JSON.parse(localStorage.getItem('adminSettings') || 'null');
    if (!settings) {
        settings = defaultSettings;
        localStorage.setItem('adminSettings', JSON.stringify(settings));
    }
    
    // Populate form fields
    Object.keys(settings).forEach(key => {
        const element = document.getElementById(`setting-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`);
        if (element) {
            if (element.type === 'checkbox') {
                element.checked = settings[key];
            } else {
                element.value = settings[key];
            }
        }
    });
}

function saveAdminSettings() {
    const settings = {};
    const formElements = document.querySelectorAll('#settings-form input, #settings-form select, #settings-form textarea');
    
    formElements.forEach(element => {
        const key = element.id.replace('setting-', '').replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        if (element.type === 'checkbox') {
            settings[key] = element.checked;
        } else if (element.type === 'number') {
            settings[key] = parseFloat(element.value) || 0;
        } else {
            settings[key] = element.value;
        }
    });
    
    localStorage.setItem('adminSettings', JSON.stringify(settings));
    showToast('Settings saved successfully!', 'success');
}

// Reviews Functions
function generateSampleReviews() {
    const sampleReviews = [
        {
            id: 'REV-001',
            productName: 'Sport Boots Premium',
            customerName: 'John Doe',
            email: 'john@example.com',
            rating: 5,
            comment: 'Excellent quality boots! Very comfortable and durable.',
            date: new Date(Date.now() - 86400000).toISOString(),
            status: 'approved'
        },
        {
            id: 'REV-002',
            productName: 'Classic Sneakers',
            customerName: 'Jane Smith',
            email: 'jane@example.com',
            rating: 4,
            comment: 'Good sneakers, but sizing runs a bit small.',
            date: new Date(Date.now() - 172800000).toISOString(),
            status: 'pending'
        },
        {
            id: 'REV-003',
            productName: 'Luxury Watch',
            customerName: 'Mike Johnson',
            email: 'mike@example.com',
            rating: 2,
            comment: 'Not worth the price. Quality is disappointing.',
            date: new Date(Date.now() - 259200000).toISOString(),
            status: 'pending'
        },
        {
            id: 'REV-004',
            productName: 'Casual Shirt',
            customerName: 'Sarah Wilson',
            email: 'sarah@example.com',
            rating: 5,
            comment: 'Love this shirt! Perfect fit and great material.',
            date: new Date(Date.now() - 345600000).toISOString(),
            status: 'approved'
        }
    ];
    
    localStorage.setItem('adminReviews', JSON.stringify(sampleReviews));
    return sampleReviews;
}

function loadAdminReviews() {
    let reviews = JSON.parse(localStorage.getItem('adminReviews') || '[]');
    if (reviews.length === 0) {
        reviews = generateSampleReviews();
    }
    
    // Update stats
    const totalReviews = reviews.length;
    const pendingReviews = reviews.filter(r => r.status === 'pending').length;
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews || 0;
    
    document.getElementById('total-reviews').textContent = totalReviews;
    document.getElementById('pending-reviews').textContent = pendingReviews;
    document.getElementById('average-rating').textContent = avgRating.toFixed(1);
    
    // Populate reviews table
    const tbody = document.getElementById('reviews-table-body');
    tbody.innerHTML = reviews.map(review => `
        <tr>
            <td><strong>${review.id}</strong></td>
            <td>
                <div>${review.productName}</div>
                <small>by ${review.customerName}</small>
            </td>
            <td>
                <div class="rating-stars">
                    ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                </div>
                <small>${review.rating}/5</small>
            </td>
            <td>
                <div class="review-comment">${review.comment}</div>
            </td>
            <td>${new Date(review.date).toLocaleDateString()}</td>
            <td>
                <span class="status-badge status-${review.status}">${review.status.charAt(0).toUpperCase() + review.status.slice(1)}</span>
            </td>
            <td>
                <div class="review-actions">
                    ${review.status === 'pending' ? `
                        <button class="btn btn-sm btn-success" onclick="approveReview('${review.id}')">Approve</button>
                        <button class="btn btn-sm btn-warning" onclick="rejectReview('${review.id}')">Reject</button>
                    ` : ''}
                    <button class="btn btn-sm btn-danger" onclick="deleteReview('${review.id}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function approveReview(reviewId) {
    const reviews = JSON.parse(localStorage.getItem('adminReviews') || '[]');
    const review = reviews.find(r => r.id === reviewId);
    if (review) {
        review.status = 'approved';
        localStorage.setItem('adminReviews', JSON.stringify(reviews));
        showToast(`Review ${reviewId} approved`, 'success');
        loadAdminReviews();
    }
}

function rejectReview(reviewId) {
    const reviews = JSON.parse(localStorage.getItem('adminReviews') || '[]');
    const review = reviews.find(r => r.id === reviewId);
    if (review) {
        review.status = 'rejected';
        localStorage.setItem('adminReviews', JSON.stringify(reviews));
        showToast(`Review ${reviewId} rejected`, 'warning');
        loadAdminReviews();
    }
}

function deleteReview(reviewId) {
    if (confirm('Are you sure you want to delete this review?')) {
        const reviews = JSON.parse(localStorage.getItem('adminReviews') || '[]');
        const filteredReviews = reviews.filter(r => r.id !== reviewId);
        localStorage.setItem('adminReviews', JSON.stringify(filteredReviews));
        showToast(`Review ${reviewId} deleted`, 'success');
        loadAdminReviews();
    }
}

// Message Detail Functions
function showMessageDetail(messageId) {
    const messages = JSON.parse(localStorage.getItem('adminMessages') || '[]');
    const message = messages.find(m => m.id === messageId);
    if (!message) return;
    
    // Mark as read
    if (message.status === 'unread') {
        message.status = 'read';
        localStorage.setItem('adminMessages', JSON.stringify(messages));
        loadAdminMessages();
    }
    
    const detailHtml = `
        <div class="message-detail-header">
            <h3>${message.subject}</h3>
            <button class="btn btn-secondary" onclick="closeMessageDetail()">Back to List</button>
        </div>
        <div class="message-detail-info">
            <div><strong>From:</strong> ${message.name} (${message.email})</div>
            <div><strong>Date:</strong> ${new Date(message.date).toLocaleString()}</div>
            <div><strong>Status:</strong> <span class="status-badge status-${message.status}">${message.status}</span></div>
        </div>
        <div class="message-detail-content">
            <p>${message.message}</p>
        </div>
        <div class="message-detail-actions">
            <button class="btn btn-primary" onclick="replyToMessage('${message.id}')">Reply</button>
            <button class="btn btn-danger" onclick="deleteMessage('${message.id}')">Delete</button>
        </div>
    `;
    
    document.getElementById('message-detail').innerHTML = detailHtml;
    document.getElementById('message-detail').style.display = 'block';
    document.getElementById('messages-list').style.display = 'none';
}

function closeMessageDetail() {
    document.getElementById('message-detail').style.display = 'none';
    document.getElementById('messages-list').style.display = 'block';
}

function replyToMessage(messageId) {
    const messages = JSON.parse(localStorage.getItem('adminMessages') || '[]');
    const message = messages.find(m => m.id === messageId);
    if (!message) return;
    
    const reply = prompt(`Reply to ${message.name}:`);
    if (reply && reply.trim()) {
        message.status = 'replied';
        localStorage.setItem('adminMessages', JSON.stringify(messages));
        showToast(`Reply sent to ${message.name}`, 'success');
        closeMessageDetail();
        loadAdminMessages();
    }
}

function deleteMessage(messageId) {
    if (confirm('Are you sure you want to delete this message?')) {
        const messages = JSON.parse(localStorage.getItem('adminMessages') || '[]');
        const filteredMessages = messages.filter(m => m.id !== messageId);
        localStorage.setItem('adminMessages', JSON.stringify(filteredMessages));
        showToast('Message deleted', 'success');
        closeMessageDetail();
        loadAdminMessages();
    }
}

// Enhanced About Page Functions with Image Upload
function setupAboutImageUploads() {
    // Story image upload
    const storyImageUpload = document.getElementById('story-image-upload');
    if (storyImageUpload) {
        storyImageUpload.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const preview = document.getElementById('story-image-preview');
                    const placeholder = document.getElementById('story-upload-placeholder');
                    
                    preview.src = e.target.result;
                    preview.style.display = 'block';
                    placeholder.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        };
    }
    
    // Team member image uploads
    for (let i = 1; i <= 3; i++) {
        const teamImageUpload = document.getElementById(`team${i}-image-upload`);
        if (teamImageUpload) {
            teamImageUpload.onchange = function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const preview = document.getElementById(`team${i}-image-preview`);
                        const placeholder = document.getElementById(`team${i}-upload-placeholder`);
                        
                        preview.src = e.target.result;
                        preview.style.display = 'block';
                        placeholder.style.display = 'none';
                    };
                    reader.readAsDataURL(file);
                }
            };
        }
    }
}

// Enhanced About Content Management with Image Support
function saveAboutContent() {
    const aboutData = {
        story: {
            title: document.getElementById('story-title')?.value || '',
            image: document.getElementById('story-image-preview')?.src || '',
            paragraph1: document.getElementById('story-paragraph1')?.value || '',
            paragraph2: document.getElementById('story-paragraph2')?.value || ''
        },
        stats: {
            customers: document.getElementById('stat-customers')?.value || '',
            products: document.getElementById('stat-products')?.value || '',
            countries: document.getElementById('stat-countries')?.value || ''
        },
        team: [],
        mission: document.getElementById('mission-text')?.value || '',
        vision: document.getElementById('vision-text')?.value || '',
        values: document.getElementById('values-text')?.value || ''
    };
    
    // Collect team data
    for (let i = 1; i <= 3; i++) {
        const teamMember = {
            name: document.getElementById(`team${i}-name`)?.value || '',
            role: document.getElementById(`team${i}-role`)?.value || '',
            image: document.getElementById(`team${i}-image-preview`)?.src || '',
            initials: document.getElementById(`team${i}-initials`)?.value || '',
            bio: document.getElementById(`team${i}-bio`)?.value || ''
        };
        aboutData.team.push(teamMember);
    }
    
    localStorage.setItem('aboutPageData', JSON.stringify(aboutData));
    showToast('About page content saved successfully!', 'success');
    
    // Trigger real-time update
    updateAboutPageRealTime();
}

function loadAboutContent() {
    const aboutData = JSON.parse(localStorage.getItem('aboutPageData') || '{}');
    
    if (aboutData.story) {
        if (document.getElementById('story-title')) document.getElementById('story-title').value = aboutData.story.title || 'Our Story';
        if (document.getElementById('story-paragraph1')) document.getElementById('story-paragraph1').value = aboutData.story.paragraph1 || '';
        if (document.getElementById('story-paragraph2')) document.getElementById('story-paragraph2').value = aboutData.story.paragraph2 || '';
        
        // Load story image
        if (aboutData.story.image && document.getElementById('story-image-preview')) {
            document.getElementById('story-image-preview').src = aboutData.story.image;
            document.getElementById('story-image-preview').style.display = 'block';
            if (document.getElementById('story-upload-placeholder')) {
                document.getElementById('story-upload-placeholder').style.display = 'none';
            }
        }
    }
    
    if (aboutData.stats) {
        if (document.getElementById('stat-customers')) document.getElementById('stat-customers').value = aboutData.stats.customers || '50K+';
        if (document.getElementById('stat-products')) document.getElementById('stat-products').value = aboutData.stats.products || '200+';
        if (document.getElementById('stat-countries')) document.getElementById('stat-countries').value = aboutData.stats.countries || '15+';
    }
    
    // Load team data
    if (aboutData.team && aboutData.team.length > 0) {
        aboutData.team.forEach((member, index) => {
            const i = index + 1;
            if (document.getElementById(`team${i}-name`)) document.getElementById(`team${i}-name`).value = member.name || '';
            if (document.getElementById(`team${i}-role`)) document.getElementById(`team${i}-role`).value = member.role || '';
            if (document.getElementById(`team${i}-initials`)) document.getElementById(`team${i}-initials`).value = member.initials || '';
            if (document.getElementById(`team${i}-bio`)) document.getElementById(`team${i}-bio`).value = member.bio || '';
            
            // Load team member image
            if (member.image && document.getElementById(`team${i}-image-preview`)) {
                document.getElementById(`team${i}-image-preview`).src = member.image;
                document.getElementById(`team${i}-image-preview`).style.display = 'block';
                if (document.getElementById(`team${i}-upload-placeholder`)) {
                    document.getElementById(`team${i}-upload-placeholder`).style.display = 'none';
                }
            }
        });
    }
    
    if (document.getElementById('mission-text')) document.getElementById('mission-text').value = aboutData.mission || '';
    if (document.getElementById('vision-text')) document.getElementById('vision-text').value = aboutData.vision || '';
    if (document.getElementById('values-text')) document.getElementById('values-text').value = aboutData.values || '';
}

function updateAboutPageRealTime() {
    // Trigger update event for About page if it's open in another tab
    const event = new CustomEvent('aboutPageUpdated', {
        detail: JSON.parse(localStorage.getItem('aboutPageData') || '{}')
    });
    window.dispatchEvent(event);
}

// Real-time update functions for all admin changes
function setupRealTimeUpdates() {
    // Listen for storage changes
    window.addEventListener('storage', function(e) {
        if (e.key === 'aboutPageData') {
            // Reload about page content if on about page
            if (window.location.pathname.includes('about.html')) {
                location.reload();
            }
        }
        
        if (e.key === 'products') {
            // Update product displays if on shop page
            if (window.location.pathname.includes('shop.html')) {
                location.reload();
            }
        }
        
        if (e.key === 'adminSettings') {
            // Update site-wide settings
            applySiteSettings();
        }
    });
    
    // Listen for custom events
    window.addEventListener('aboutPageUpdated', function(e) {
        if (window.location.pathname.includes('about.html')) {
            loadAboutPageContent(e.detail);
        }
    });
    
    window.addEventListener('productAdded', function(e) {
        if (window.location.pathname.includes('shop.html')) {
            location.reload();
        }
    });
}

function applySiteSettings() {
    const settings = JSON.parse(localStorage.getItem('adminSettings') || '{}');
    
    // Update site title if changed
    if (settings.siteName && document.title.includes('Shoomatic')) {
        document.title = document.title.replace('Shoomatic', settings.siteName);
    }
    
    // Update currency displays
    if (settings.currency) {
        const currencyElements = document.querySelectorAll('.currency');
        currencyElements.forEach(el => {
            const symbol = getCurrencySymbol(settings.currency);
            el.textContent = symbol;
        });
    }
    
    // Apply maintenance mode
    if (settings.maintenanceMode) {
        showMaintenanceMode();
    }
}

function getCurrencySymbol(currency) {
    const symbols = {
        'USD': '$',
        'EUR': '€',
        'GBP': '£',
        'JPY': '¥'
    };
    return symbols[currency] || '$';
}

function showMaintenanceMode() {
    if (!currentUser || currentUser.role !== 'admin') {
        document.body.innerHTML = `
            <div style="display: flex; justify-content: center; align-items: center; height: 100vh; background: #f8f9fa;">
                <div style="text-align: center; padding: 2rem;">
                    <h1 style="color: #333; margin-bottom: 1rem;">🔧 Maintenance Mode</h1>
                    <p style="color: #666; font-size: 1.1rem;">We're currently performing maintenance. Please check back soon!</p>
                </div>
            </div>
        `;
    }
}

// Enhanced product submission with real-time updates
function triggerProductUpdate() {
    const event = new CustomEvent('productAdded');
    window.dispatchEvent(event);
}

// Make admin functions globally available
window.showProductForm = showProductForm;
window.hideProductForm = hideProductForm;
window.addColorOption = addColorOption;
window.previewProduct = previewProduct;
window.changePreviewImage = changePreviewImage;
window.updateOrderStatus = updateOrderStatus;
window.loadAnalyticsData = loadAnalyticsData;
window.loadAdminSettings = loadAdminSettings;
window.saveAdminSettings = saveAdminSettings;
window.loadAdminReviews = loadAdminReviews;
window.approveReview = approveReview;
window.rejectReview = rejectReview;
window.deleteReview = deleteReview;
window.showMessageDetail = showMessageDetail;
window.closeMessageDetail = closeMessageDetail;
window.replyToMessage = replyToMessage;
window.deleteMessage = deleteMessage;
window.setupAboutImageUploads = setupAboutImageUploads;
window.saveAboutContent = saveAboutContent;
window.loadAboutContent = loadAboutContent;