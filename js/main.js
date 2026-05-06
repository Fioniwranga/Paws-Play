/**
 * Global Site Logic
 */

const Store = {
    products: [
        { id: 1, name: "Premium Salmon Kibble", category: "Dog Food", price: 45.99, image: "image/product1.png", rating: 4.8 },
        { id: 2, name: "Wooden Cat Climber", category: "Cat Toys", price: 129.00, image: "image/product2.png", rating: 5.0 },
        { id: 3, name: "Orthopaedic Cozy Bed", category: "Accessories", price: 89.50, image: "image/product3.png", rating: 4.9 },
        { id: 4, name: "Gourmet Canned Feast", category: "Cat Food", price: 3.50, image: "image/cat_food_can.png", rating: 4.5 },
        { id: 5, name: "Squeaky Plush Bone", category: "Dog Toys", price: 12.00, image: "image/dog_toy_squeaky.png", rating: 4.7 },
        { id: 6, name: "Organic Puppy Kibble", category: "Dog Food", price: 52.00, image: "image/dog_food_premium.png", rating: 4.9 },
        { id: 7, name: "Feather Wand Toy", category: "Cat Toys", price: 8.99, image: "image/cat_toy_wand.png", rating: 4.6 }
    ],
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    
    init() {
        this.updateCartCount();
        this.setupNavbar();
        this.renderProducts();
        this.setupNewsletter();
        this.setupCursorTrail();
        this.setupModals();
    },

    setupNavbar() {
        const nav = document.querySelector('nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    },

    setupModals() {
        // Search Modal
        const searchBtn = document.getElementById('search-btn');
        const searchOverlay = document.getElementById('search-overlay');
        const closeSearch = document.querySelector('.close-search');

        if (searchBtn && searchOverlay) {
            searchBtn.addEventListener('click', () => {
                searchOverlay.classList.add('active');
                document.getElementById('search-input').focus();
            });
            closeSearch.addEventListener('click', () => searchOverlay.classList.remove('active'));
            
            // Close on escape
            window.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') searchOverlay.classList.remove('active');
            });
        }

        // User Modal
        const userBtn = document.getElementById('user-btn');
        const userModal = document.getElementById('user-modal');
        const closeModal = document.querySelector('.close-modal');

        if (userBtn && userModal) {
            userBtn.addEventListener('click', () => userModal.classList.add('active'));
            closeModal.addEventListener('click', () => userModal.classList.remove('active'));
            
            userModal.addEventListener('click', (e) => {
                if (e.target === userModal) userModal.classList.remove('active');
            });
        }
    },

    renderProducts() {
        const grid = document.querySelector('.products-grid');
        if (!grid) return;

        grid.innerHTML = this.products.map(p => `
            <div class="product-card" data-aos="fade-up">
                <div class="product-img-wrapper">
                    <img src="${p.image}" alt="${p.name}" class="product-img">
                </div>
                <div class="product-info">
                    <div class="product-category">${p.category}</div>
                    <h3 class="product-title">${p.name}</h3>
                    <div class="product-price">₹${(p.price * 80).toFixed(0)}</div>
                </div>
                <div class="add-to-cart" onclick="Store.addToCart(${p.id})">
                    <i class="lucide-shopping-cart"></i>
                </div>
            </div>
        `).join('');
    },

    addToCart(id) {
        const product = this.products.find(p => p.id === id);
        const existingItem = this.cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }
        
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
        
        // Show notification
        this.showToast(`${product.name} added to cart!`);
    },

    updateCartCount() {
        const badges = document.querySelectorAll('.cart-badge');
        const totalItems = this.cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        badges.forEach(b => b.textContent = totalItems);
    },

    showToast(msg) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 24px;
            right: 24px;
            background: var(--primary);
            color: white;
            padding: 16px 32px;
            border-radius: 100px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 2000;
            transform: translateY(100px);
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        toast.textContent = msg;
        document.body.appendChild(toast);
        
        requestAnimationFrame(() => {
            toast.style.transform = 'translateY(0)';
        });

        setTimeout(() => {
            toast.style.transform = 'translateY(100px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    setupNewsletter() {
        const form = document.querySelector('.newsletter-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.showToast("Thanks for subscribing!");
                form.reset();
            });
        }
    },

    setupCursorTrail() {
        let lastPawTime = 0;
        let stepCount = 0;
        
        window.addEventListener('mousemove', (e) => {
            const now = Date.now();
            if (now - lastPawTime > 150) {
                this.createPawPrint(e.clientX, e.clientY, stepCount++);
                lastPawTime = now;
            }
        });
    },

    createPawPrint(x, y, step) {
        const paw = document.createElement('div');
        paw.className = 'paw-trail';
        paw.style.left = `${x}px`;
        paw.style.top = `${y}px`;
        
        const offset = step % 2 === 0 ? 15 : -15;
        const rotation = (Math.random() - 0.5) * 30 + (step % 2 === 0 ? 10 : -10);
        
        paw.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) translate(${offset}px, 0)`;
        
        paw.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M11 5a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm6 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm-8 6a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm10 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm-5 1.5c-2.5 0-4.5 1.5-5 3.5-.5 2 1 4.5 5 4.5s5.5-2.5 5-4.5-2.5-3.5-5-3.5z"/></svg>`;
        
        document.body.appendChild(paw);
        
        setTimeout(() => {
            paw.remove();
        }, 1500);
    }
};

document.addEventListener('DOMContentLoaded', () => Store.init());
