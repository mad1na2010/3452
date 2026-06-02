// Data
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max 256GB",
        brand: "Apple",
        price: 13999000,
        oldPrice: 15500000,
        image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=400",
        rating: 4.9,
        reviews: 128,
        badge: "Yangi",
        category: "iphone",
        specs: {
            display: "6.7' OLED",
            processor: "A17 Pro",
            camera: "48MP + 12MP + 12MP",
            battery: "4422 mAh"
        }
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra 512GB",
        brand: "Samsung",
        price: 11200000,
        oldPrice: 16000000,
        image: "https://images.unsplash.com/photo-1610945265078-3858a0828671?w=400",
        rating: 4.8,
        reviews: 96,
        badge: "Chegirma",
        category: "samsung",
        specs: {
            display: "6.8' AMOLED",
            processor: "Snapdragon 8 Gen 3",
            camera: "200MP + 50MP + 12MP",
            battery: "5000 mAh"
        }
    },
    {
        id: 3,
        name: "Xiaomi 14 Ultra 512GB",
        brand: "Xiaomi",
        price: 10499000,
        oldPrice: 12000000,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff23?w=400",
        rating: 4.7,
        reviews: 84,
        badge: "Yangi",
        category: "xiaomi",
        specs: {
            display: "6.73' AMOLED",
            processor: "Snapdragon 8 Gen 3",
            camera: "50MP Quad",
            battery: "5000 mAh"
        }
    },
    {
        id: 4,
        name: "iPhone 14 Pro 128GB",
        brand: "Apple",
        price: 10500000,
        oldPrice: 12500000,
        image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
        rating: 4.8,
        reviews: 156,
        badge: "Chegirma",
        category: "iphone",
        specs: {
            display: "6.1' OLED",
            processor: "A16 Bionic",
            camera: "48MP + 12MP + 12MP",
            battery: "3200 mAh"
        }
    },
    {
        id: 5,
        name: "Samsung Galaxy Z Flip 5",
        brand: "Samsung",
        price: 8500000,
        oldPrice: 11000000,
        image: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=400",
        rating: 4.6,
        reviews: 72,
        badge: "Chegirma",
        category: "samsung",
        specs: {
            display: "6.7' Foldable",
            processor: "Snapdragon 8 Gen 2",
            camera: "12MP + 12MP",
            battery: "3700 mAh"
        }
    },
    {
        id: 6,
        name: "OPPO Find X7 Ultra",
        brand: "OPPO",
        price: 9200000,
        oldPrice: 10500000,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400",
        rating: 4.5,
        reviews: 45,
        badge: "Yangi",
        category: "oppo",
        specs: {
            display: "6.82' AMOLED",
            processor: "Snapdragon 8 Gen 3",
            camera: "50MP Quad",
            battery: "5000 mAh"
        }
    },
    {
        id: 7,
        name: "Xiaomi Redmi Note 13 Pro",
        brand: "Xiaomi",
        price: 3500000,
        oldPrice: 4200000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
        rating: 4.4,
        reviews: 203,
        badge: "Chegirma",
        category: "xiaomi",
        specs: {
            display: "6.67' AMOLED",
            processor: "Snapdragon 7s Gen 2",
            camera: "200MP + 8MP + 2MP",
            battery: "5100 mAh"
        }
    },
    {
        id: 8,
        name: "iPhone 13 128GB",
        brand: "Apple",
        price: 7500000,
        oldPrice: 9000000,
        image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400",
        rating: 4.7,
        reviews: 312,
        badge: "Chegirma",
        category: "iphone",
        specs: {
            display: "6.1' OLED",
            processor: "A15 Bionic",
            camera: "12MP + 12MP",
            battery: "3227 mAh"
        }
    },
    {
        id: 9,
        name: "Samsung Galaxy A55 5G 256GB",
        brand: "Samsung",
        price: 4500000,
        oldPrice: 5200000,
        image: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=400",
        rating: 4.5,
        reviews: 89,
        badge: "Yangi",
        category: "samsung",
        specs: {
            display: "6.6' Super AMOLED",
            processor: "Exynos 1480",
            camera: "50MP + 12MP + 5MP",
            battery: "5000 mAh"
        }
    },
    {
        id: 10,
        name: "Xiaomi Redmi Note 12 128GB",
        brand: "Xiaomi",
        price: 2200000,
        oldPrice: 2800000,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff23?w=400",
        rating: 4.3,
        reviews: 156,
        badge: "Chegirma",
        category: "xiaomi",
        specs: {
            display: "6.67' AMOLED",
            processor: "Snapdragon 685",
            camera: "50MP + 8MP + 2MP",
            battery: "5000 mAh"
        }
    },
    {
        id: 11,
        name: "iPhone 12 64GB",
        brand: "Apple",
        price: 5800000,
        oldPrice: 6800000,
        image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400",
        rating: 4.6,
        reviews: 245,
        badge: "Chegirma",
        category: "iphone",
        specs: {
            display: "6.1' OLED",
            processor: "A14 Bionic",
            camera: "12MP + 12MP",
            battery: "2815 mAh"
        }
    },
    {
        id: 12,
        name: "OPPO Reno 11 Pro 256GB",
        brand: "OPPO",
        price: 5100000,
        oldPrice: 5900000,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400",
        rating: 4.4,
        reviews: 67,
        badge: "Yangi",
        category: "oppo",
        specs: {
            display: "6.7' AMOLED",
            processor: "Dimensity 8200",
            camera: "50MP + 8MP + 32MP",
            battery: "4600 mAh"
        }
    }
];

let cart = [];
let likes = [];
let currentFilter = 'all';
let isDarkMode = false;

// Filiallar uchun map URL'lari
const branchMaps = {
    chilonzor: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2995.611963538137!2d69.205992515381!3d41.282779779273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8ba285f18b61%3A0x7e4352e4b8b8f7!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s",
    yunusobod: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2995.611963538137!2d69.205992515381!3d41.282779779273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8ba285f18b61%3A0x7e4352e4b8b8f7!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s",
    samarqand: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3121.858473513324!2d66.959375315308!3d39.654575979457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f4d190000000000%3A0x8b9b8b9b8b9b8b9b!2sSamarkand%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s",
    buxoro: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3121.858473513324!2d64.416666615308!3d39.766667079457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f4d190000000000%3A0x8b9b8b9b8b9b8b9b!2sBukhara%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s",
    fargona: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3121.858473513324!2d71.783333315308!3d40.383333079457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f4d190000000000%3A0x8b9b8b9b8b9b8b9b!2sFergana%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
};

// DOM Elements
const preloader = document.querySelector('.preloader');
const header = document.getElementById('header');
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const themeToggle = document.getElementById('theme-toggle');
const settingsBtn = document.getElementById('settings-btn');
const settingsDropdown = document.getElementById('settings-dropdown');
const settingsClose = document.getElementById('settings-close');
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const searchClose = document.getElementById('search-close');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const likesBtn = document.getElementById('likes-btn');
const likesSidebar = document.getElementById('likes-sidebar');
const likesClose = document.getElementById('likes-close');
const likesItems = document.getElementById('likes-items');
const likesCount = document.getElementById('likes-count');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartClose = document.getElementById('cart-close');
const overlay = document.getElementById('overlay');
const productsGrid = document.getElementById('products-grid');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPrice = document.getElementById('total-price');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const filterBtns = document.querySelectorAll('.filter-btn');
const quickViewModal = document.getElementById('quick-view-modal');
const modalBody = document.getElementById('modal-body');
const scrollUp = document.getElementById('scroll-up');
const featuresModal = document.getElementById('features-modal');
const chatBotCircle = document.getElementById('chat-bot-circle');
const chatBot = document.getElementById('chat-bot');
const mapFrame = document.getElementById('map-frame');

// Preloader
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hide');
        initParticles();
    }, 1000);
});

// Particles
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        container.appendChild(particle);
    }
}

// Scroll Up
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollUp.classList.add('visible');
    } else {
        scrollUp.classList.remove('visible');
    }
    
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

scrollUp.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Settings Dropdown
settingsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    settingsDropdown.classList.toggle('active');
    settingsBtn.classList.toggle('active');
});

settingsClose.addEventListener('click', () => {
    settingsDropdown.classList.remove('active');
    settingsBtn.classList.remove('active');
});

document.addEventListener('click', (e) => {
    if (!settingsDropdown.contains(e.target) && !settingsBtn.contains(e.target)) {
        settingsDropdown.classList.remove('active');
        settingsBtn.classList.remove('active');
    }
});

function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    const themeSwitch = document.getElementById('theme-switch');
    themeSwitch.classList.toggle('active');
    showToast(isDarkMode ? 'Dark mode yoqildi' : 'Light mode yoqildi');
}

// Features Modal
function showFeatures() {
    featuresModal.classList.add('active');
    settingsDropdown.classList.remove('active');
    settingsBtn.classList.remove('active');
}

function closeFeatures() {
    featuresModal.classList.remove('active');
}

// Mobile Menu
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Search Functionality
searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
    searchInput.focus();
});

searchClose.addEventListener('click', closeSearch);

function closeSearch() {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
}

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query.length === 0) {
        searchResults.innerHTML = '';
        return;
    }

    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        searchResults.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>"${query}" bo'yicha hech narsa topilmadi</p>
            </div>
        `;
    } else {
        searchResults.innerHTML = filtered.map(product => `
            <div class="search-result-item" onclick="quickView(${product.id}); closeSearch();">
                <img src="${product.image}" alt="${product.name}">
                <div class="search-result-info">
                    <h4>${product.name}</h4>
                    <div class="price">${formatPrice(product.price)}</div>
                </div>
                <button class="search-like-btn ${isLiked(product.id) ? 'active' : ''}" 
                        onclick="event.stopPropagation(); toggleLike(${product.id}); this.classList.toggle('active');">
                    <i class="${isLiked(product.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
        `).join('');
    }
});

// Likes Sidebar
likesBtn.addEventListener('click', () => {
    likesSidebar.classList.add('active');
    overlay.classList.add('active');
});

likesClose.addEventListener('click', closeLikes);
overlay.addEventListener('click', closeLikes);

function closeLikes() {
    likesSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

// Cart Sidebar
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

cartClose.addEventListener('click', closeCart);

function closeCart() {
    cartSidebar.classList.remove('active');
    if (!likesSidebar.classList.contains('active')) {
        overlay.classList.remove('active');
    }
}

// Format Price
function formatPrice(price) {
    return price.toLocaleString('uz-UZ') + " so'm";
}

// Render Products
function renderProducts(filter = 'all') {
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card" data-category="${product.category}">
            ${product.badge ? `<span class="product-badge ${product.badge === 'Chegirma' ? 'sale' : ''}">${product.badge}</span>` : ''}
            <div class="product-actions">
                <button class="action-btn" onclick="quickView(${product.id})" title="Tezkor ko'rish">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn ${isLiked(product.id) ? 'active' : ''}" onclick="toggleLike(${product.id})" title="Sevimlilarga qo'shish">
                    <i class="${isLiked(product.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    ${product.oldPrice ? `<span class="original-price">${formatPrice(product.oldPrice)}</span>` : ''}
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Savatga qo'shish
                </button>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Filter Products
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderProducts(currentFilter);
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
});
// Filter by Category from Cards
function filterByCategory(category) {
    // Kategoriya kartalaridan active classni olib tashlash
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active-category');
    });
    
    // Bosilgan kategoriyaga active class qo'shish
    const activeCard = document.getElementById(`cat-${category}`);
    if (activeCard) {
        activeCard.classList.add('active-category');
    } else if (category === 'all') {
        document.getElementById('cat-all').classList.add('active-category');
    }
    
    // Filter tugmalarini yangilash
    filterBtns.forEach(b => b.classList.remove('active'));
    
    let filterValue = 'all';
    if (category === 'iphone') filterValue = 'iphone';
    else if (category === 'samsung') filterValue = 'samsung';
    else if (category === 'xiaomi') filterValue = 'xiaomi';
    else if (category === 'oppo') filterValue = 'oppo';
    else filterValue = 'all';
    
    const filterBtn = document.querySelector(`[data-filter="${filterValue}"]`);
    if (filterBtn) filterBtn.classList.add('active');
    currentFilter = filterValue;
    
    renderProducts(currentFilter);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Like Functions
function isLiked(productId) {
    return likes.some(item => item.id === productId);
}

function toggleLike(productId) {
    const product = products.find(p => p.id === productId);
    const index = likes.findIndex(item => item.id === productId);
    
    if (index > -1) {
        likes.splice(index, 1);
        showToast('Sevimlilardan olib tashlandi');
    } else {
        likes.push(product);
        showToast('Sevimlilarga qo\'shildi!');
    }
    
    updateLikes();
    renderProducts(currentFilter);
}

function updateLikes() {
    likesCount.textContent = likes.length;
    
    if (likes.length === 0) {
        likesItems.innerHTML = `
            <div class="empty-likes">
                <i class="fas fa-heart"></i>
                <p>Sevimlilar ro'yxati bo'sh</p>
            </div>
        `;
    } else {
        likesItems.innerHTML = likes.map(item => `
            <div class="like-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="like-item-details">
                    <h4>${item.name}</h4>
                    <div class="like-item-price">${formatPrice(item.price)}</div>
                    <div class="like-item-actions">
                        <button class="btn-add" onclick="addToCart(${item.id}); toggleLike(${item.id});">
                            <i class="fas fa-cart-plus"></i> Savatga
                        </button>
                        <button class="btn-remove" onclick="toggleLike(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <button class="like-item-remove" onclick="toggleLike(${item.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId) || {
        id: 999,
        name: "Samsung Galaxy Z Fold 5",
        price: 18999000,
        image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=400"
    };
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showToast('Mahsulot savatga qo\'shildi!');
}

// Update Cart
function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Savatingiz bo'sh</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = formatPrice(total);
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showToast('Mahsulot o\'chirildi');
}

// Quick View
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-details">
            <h2>${product.name}</h2>
            <div class="modal-brand">${product.brand}</div>
            <div class="modal-price">${formatPrice(product.price)}</div>
            <div class="product-rating" style="margin-bottom: 15px;">
                ${generateStars(product.rating)}
                <span>(${product.reviews} sharh)</span>
            </div>
            <p class="modal-desc">Bu mahsulot eng so'nggi texnologiyalar bilan jihozlangan. Yuqori sifatli materiallar va zamonaviy dizayn.</p>
            <div class="modal-specs">
                <h4>Texnik xususiyatlar:</h4>
                <div class="spec-row">
                    <span>Ekran:</span>
                    <span>${product.specs.display}</span>
                </div>
                <div class="spec-row">
                    <span>Protsessor:</span>
                    <span>${product.specs.processor}</span>
                </div>
                <div class="spec-row">
                    <span>Kamera:</span>
                    <span>${product.specs.camera}</span>
                </div>
                <div class="spec-row">
                    <span>Batareya:</span>
                    <span>${product.specs.battery}</span>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
                    <i class="fas fa-cart-plus"></i> Savatga qo'shish
                </button>
                <button class="btn btn-outline ${isLiked(product.id) ? 'active' : ''}" 
                        onclick="toggleLike(${product.id}); this.classList.toggle('active');">
                    <i class="${isLiked(product.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
        </div>
    `;
    
    quickViewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Toast Notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Hero Slider
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dots .dot');
const prevBtn = document.querySelector('.arrow.prev');
const nextBtn = document.querySelector('.arrow.next');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

setInterval(nextSlide, 6000);

// Testimonials Slider
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
    testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Countdown Timer
function updateCountdown() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);
    
    function calculate() {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    calculate();
    setInterval(calculate, 1000);
}

// Chat Bot
function openChat() {
    chatBot.classList.remove('minimized');
    chatBotCircle.style.display = 'none';
}

function closeChat() {
    chatBot.classList.add('minimized');
    chatBotCircle.style.display = 'flex';
}

function toggleChat() {
    if (chatBot.classList.contains('minimized')) {
        chatBot.classList.remove('minimized');
        chatBotCircle.style.display = 'none';
    } else {
        chatBot.classList.add('minimized');
        chatBotCircle.style.display = 'flex';
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const message = chatInput.value.trim();
    if (!message) return;
    
    addMessage(message, 'user');
    chatInput.value = '';
    
    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, 'bot');
    }, 800);
}

function sendSuggestion(text) {
    addMessage(text, 'user');
    setTimeout(() => {
        const response = getBotResponse(text);
        addMessage(response, 'bot');
    }, 800);
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = `<div class="message-content">${text}</div>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChatKeyPress(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
}

function getBotResponse(message) {
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('narx') || lowerMsg.includes('narxi') || lowerMsg.includes('qancha')) {
        return "Bizda turli narxdagi telefonlar mavjud: budget segmentdan (3-5 mln) flagship modellargacha (15-20 mln). Aniq narxni mahsulot sahifasidan ko'rishingiz mumkin. Qanday narx oralig'ida qidiryapsiz?";
    }
    
    if (lowerMsg.includes('yetkazib berish') || lowerMsg.includes('yetkazib berish')) {
        return "Ha, albatta! Toshkent bo'ylab 1 kun, boshqa viloyatlarga 2-3 kun ichida bepul yetkazib beramiz. Buyurtmangizni kuzatib borishingiz mumkin.";
    }
    
    if (lowerMsg.includes('kafolat') || lowerMsg.includes('garantiya')) {
        return "Barcha telefonlarimizga 1 yil rasmiy kafolat beriladi. Apple mahsulotlarida Apple Care xizmati ham mavjud. Nosozlik yuz berganda bepul ta'mirlash yoki almashtirish kafolatlanadi.";
    }
    
    if (lowerMsg.includes('telefon') && (lowerMsg.includes('tanlash') || lowerMsg.includes('yordam'))) {
        return "Albatta yordam beraman! Qanday telefon qidiryapsiz? Budgetingiz qancha? Asosiy ehtiyojlaringiz nima (kamera, o'yin, biznes)?";
    }
    
    if (lowerMsg.includes('salom') || lowerMsg.includes('assalom')) {
        return "Assalomu alaykum! Sizga qanday yordam berishim mumkin? Telefon tanlash, narxlar yoki yetkazib berish haqida savollaringiz bormi?";
    }
    
    if (lowerMsg.includes('rahmat')) {
        return "Arzimaydi! Boshqa savollaringiz bo'lsa, bemalol so'rang. Yaxshi kun tilayman! 😊";
    }
    
    return "Tushunmadim. Iltimos, aniqroq yozing yoki quyidagi tezkor savollardan birini tanlang. Yoki operator bilan bog'lanishni xohlaysizmi?";
}

// Info Modal
const infoModal = document.getElementById('info-modal');
const infoBody = document.getElementById('info-body');

const infoContent = {
    delivery: {
        title: "Yetkazib berish",
        content: `
            <p><strong>Toshkent shahar:</strong> 1 kun ichida bepul yetkazib berish</p>
            <p><strong>Viloyatlar:</strong> 2-3 ish kuni ichida yetkazib berish</p>
            <p><strong>Yetkazib berish vaqti:</strong> 9:00 - 20:00</p>
            <p><strong>Buyurtmani kuzatish:</strong> Telegram orqali real vaqt rejimida kuzatib borishingiz mumkin</p>
            <p><strong>To'lov usullari:</strong> Naqd, karta, Payme, Click, Uzum</p>
        `
    },
    payment: {
        title: "To'lov usullari",
        content: `
            <ul>
                <li>Naqd pul - do'konimizdan olib ketishda</li>
                <li>Bank kartasi - Visa, Mastercard, UzCard, Humo</li>
                <li>Payme - mobil ilova orqali</li>
                <li>Click - mobil ilova orqali</li>
                <li>Uzum Nasiya - bo'lib to'lash</li>
                <li>Apelsin - bo'lib to'lash</li>
            </ul>
            <p><strong>Muddatli to'lov:</strong> 3, 6, 12 oyga bo'lib to'lash imkoniyati mavjud (foizsiz)</p>
        `
    },
    return: {
        title: "Qaytarish siyosati",
        content: `
            <p><strong>14 kun ichida qaytarish:</strong> Agar mahsulot sizga yoqmasa yoki nosozlik aniqlansa</p>
            <p><strong>Shartlar:</strong></p>
            <ul>
                <li>Mahsulot ishlatilmagan bo'lishi kerak</li>
                <li>Quti va barcha aksessuarlar saqlanishi kerak</li>
                <li>Chek yoki buyurtma raqami bo'lishi kerak</li>
            </ul>
            <p><strong>Pul qaytarish:</strong> 3-5 ish kuni ichida kartangizga o'tkaziladi</p>
        `
    },
    warranty: {
        title: "Kafolat shartlari",
        content: `
            <p><strong>Asosiy kafolat:</strong> 1 yil davomida bepul ta'mirlash</p>
            <p><strong>Kafolatga kiritilgan:</strong></p>
            <ul>
                <li>Zavod nosozliklari</li>
                <li>Dasturiy ta'minot muammolari</li>
                <li>Batareya almashtirish (kamayish 80% dan past bo'lsa)</li>
            </ul>
            <p><strong>Kafolatga kiritilmagan:</strong> Foydalanuvchi xatoliklari, suv shikastlanishi, mexanik zararlar</p>
            <p><strong>Apple Care:</strong> iPhone uchun qo'shimcha 2 yil kafolat</p>
        `
    },
    faq: {
        title: "Tez-tez so'raladigan savollar",
        content: `
            <p><strong>Telefon originalmi?</strong><br>Ha, barcha mahsulotlar rasmiy garantiya bilan keladi. IMEI kodini tekshirish mumkin.</p>
            <p><strong>Narxni pasaytirish mumkinmi?</strong><br>Do'konimizda doimiy chegirmalar va aksiyalar mavjud. 2 ta mahsulot olsangiz, qo'shimcha chegirma olasiz.</p>
            <p><strong>Almashtirish mumkinmi?</strong><br>Ha, eski telefoningizni topshirib, yangisiga qo'shimcha to'lov bilan almashtirish mumkin (Trade-in).</p>
            <p><strong>Qachon ishlaydi?</strong><br>Du-Sha: 9:00-20:00, Yak: 10:00-18:00</p>
        `
    }
};

function showDelivery() { showInfo('delivery'); }
function showPayment() { showInfo('payment'); }
function showReturn() { showInfo('return'); }
function showWarranty() { showInfo('warranty'); }
function showFAQ() { showInfo('faq'); }

function showInfo(type) {
    const info = infoContent[type];
    if (info) {
        infoBody.innerHTML = `
            <h2>${info.title}</h2>
            ${info.content}
        `;
        infoModal.classList.add('active');
        settingsDropdown.classList.remove('active');
        settingsBtn.classList.remove('active');
    }
}

function closeInfoModal() {
    infoModal.classList.remove('active');
}

// Filiallarni ko'rsatish
function showBranch(branch) {
    // Barcha contact-card lardan active classni olib tashlash
    document.querySelectorAll('.contact-card').forEach(card => {
        card.classList.remove('active-branch');
    });
    
    // Bosilgan kartaga active class qo'shish
    const cards = document.querySelectorAll('.contact-card');
    cards.forEach(card => {
        if (card.querySelector('h4').textContent.toLowerCase().includes(branch)) {
            card.classList.add('active-branch');
        }
    });
    
    // Mapni yangilash
    if (mapFrame && branchMaps[branch]) {
        mapFrame.src = branchMaps[branch];
    }
}

// Close modals on outside click
window.addEventListener('click', (e) => {
    if (e.target === quickViewModal) {
        closeQuickView();
    }
    if (e.target === infoModal) {
        closeInfoModal();
    }
    if (e.target === featuresModal) {
        closeFeatures();
    }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        }
    });
});

// Active Nav Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Form Submissions
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Obuna bo\'ldingiz! Rahmat!');
    e.target.reset();
});

document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Xabar yuborildi! Tez orada javob beramiz.');
    e.target.reset();
});

// Load More
document.getElementById('load-more').addEventListener('click', () => {
    showToast('Ko\'proq mahsulotlar yuklanmoqda...');
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCountdown();
    updateCart();
    updateLikes();
    
    // Chat bot starts minimized
    document.getElementById('chat-bot').classList.add('minimized');
    document.getElementById('chat-bot-circle').style.display = 'flex';
    
    // Kategoriyalardan 'all' ni active qilish
    document.getElementById('cat-all').classList.add('active-category');
});