class App {
    constructor() {
        this.auth = new Auth();
        this.cart = new Cart();
        this.initialize();
    }

    async initialize() {
        this.setupEventListeners();
        await this.loadCategories();
        await this.loadProducts();
        
        if (this.auth.user) {
            await this.loadCart();
        }

        this.auth.updateAuthUI();
    }

    setupEventListeners() {
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.loadProducts(null, e.target.value);
        });
    }

    async loadCategories() {
        try {
            const response = await API.getCategories();
            const categories = response.categories || [];

            const categoryList = document.getElementById('categoriesList');
            categoryList.innerHTML = '';

            const allBtn = document.createElement('div');
            allBtn.className = 'category-card';
            allBtn.innerHTML = `
                <div class="category-icon">🏪</div>
                <div>All Products</div>
            `;
            allBtn.addEventListener('click', () => this.loadProducts());
            categoryList.appendChild(allBtn);

            categories.forEach(category => {
                const card = document.createElement('div');
                card.className = 'category-card';
                card.innerHTML = `
                    <div class="category-icon">🏷️</div>
                    <div>${category.name}</div>
                `;
                card.addEventListener('click', () => this.loadProducts(category.id));
                categoryList.appendChild(card);
            });
        } catch (error) {
            console.error('Failed to load categories:', error);
        }
    }

    async loadProducts(categoryId = null, search = null) {
        try {
            const response = await API.getProducts(categoryId, search);
            const products = response.products || [];

            const productsList = document.getElementById('productsList');
            productsList.innerHTML = '';

            if (products.length === 0) {
                productsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No products found</p>';
                return;
            }

            products.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';

                const stockClass = product.stock > 0 ? '' : 'disabled';
                const stockText = product.stock > 0 ? `${product.stock} in stock` : 'Out of stock';
                const buttonDisabled = product.stock === 0 ? 'disabled' : '';

                card.innerHTML = `
                    <div class="product-image">📦</div>
                    <div class="product-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-description">${product.description || 'Quality product'}</div>
                        <div class="product-meta">
                            <span>⚡ ${product.delivery_time}</span>
                            <span>⭐ ${product.rating || 'N/A'}</span>
                        </div>
                        <div class="product-price">₹${product.price}</div>
                        <div class="product-stock">${stockText}</div>
                        <button class="add-to-cart-btn" onclick="window.app.cart.addItem(${product.id})" ${buttonDisabled}>
                            Add to Cart
                        </button>
                    </div>
                `;

                productsList.appendChild(card);
            });
        } catch (error) {
            console.error('Failed to load products:', error);
        }
    }

    async loadCart() {
        if (this.auth.user) {
            await this.cart.loadCart(this.auth.user.id);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});