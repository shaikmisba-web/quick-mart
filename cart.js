class Cart {
    constructor() {
        this.items = [];
        this.setupEventListeners();
    }

    setupEventListeners() {
        const cartIcon = document.querySelector('.cart-icon');
        const cartSidebar = document.getElementById('cartSidebar');
        const closeCartBtn = cartSidebar.querySelector('.close-cart');
        const overlay = document.getElementById('overlay');

        cartIcon.addEventListener('click', () => this.toggleSidebar());
        closeCartBtn.addEventListener('click', () => this.toggleSidebar());
        overlay.addEventListener('click', () => this.closeSidebar());

        const checkoutBtn = document.getElementById('checkoutBtn');
        checkoutBtn.addEventListener('click', () => this.checkout());
    }

    async addItem(productId) {
        const auth = window.app?.auth;
        if (!auth.user) {
            alert('Please log in to add items to cart');
            auth.openModal();
            return;
        }

        try {
            const response = await API.addToCart(auth.user.id, productId, 1);
            if (response.cart) {
                this.items = response.cart.items || [];
                this.render();
            }
        } catch (error) {
            console.error('Failed to add item to cart:', error);
        }
    }

    async loadCart(userId) {
        try {
            const response = await API.getCart(userId);
            if (response) {
                this.items = response.items || [];
                this.render();
            }
        } catch (error) {
            console.error('Failed to load cart:', error);
        }
    }

    async removeItem(itemId) {
        try {
            const response = await API.removeFromCart(itemId);
            if (response.cart) {
                this.items = response.cart.items || [];
                this.render();
            }
        } catch (error) {
            console.error('Failed to remove item:', error);
        }
    }

    async updateItem(itemId, quantity) {
        try {
            const response = await API.updateCartItem(itemId, quantity);
            if (response.cart) {
                this.items = response.cart.items || [];
                this.render();
            }
        } catch (error) {
            console.error('Failed to update item:', error);
        }
    }

    render() {
        const cartItems = document.getElementById('cartItems');
        const cartCount = document.getElementById('cartCount');
        const cartTotal = document.getElementById('cartTotal');

        if (this.items.length === 0) {
            cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
            cartCount.textContent = '0';
            cartTotal.textContent = '₹0';
            return;
        }

        let html = '';
        let total = 0;

        this.items.forEach(item => {
            const subtotal = item.product.price * item.quantity;
            total += subtotal;

            html += `
                <div class="cart-item">
                    <div class="cart-item-image">📦</div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.product.name}</div>
                        <div>₹${item.product.price}</div>
                        <div class="cart-item-quantity">
                            <button class="qty-btn" onclick="window.app.cart.updateItem(${item.id}, ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="window.app.cart.updateItem(${item.id}, ${item.quantity + 1})">+</button>
                            <button class="remove-btn" onclick="window.app.cart.removeItem(${item.id})">Remove</button>
                        </div>
                    </div>
                </div>
            `;
        });

        cartItems.innerHTML = html;
        cartCount.textContent = this.items.length;
        cartTotal.textContent = `₹${total.toFixed(2)}`;
    }

    toggleSidebar() {
        document.getElementById('cartSidebar').classList.toggle('active');
        document.getElementById('overlay').classList.toggle('active');
    }

    closeSidebar() {
        document.getElementById('cartSidebar').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
    }

    async checkout() {
        const auth = window.app?.auth;
        if (!auth.user) {
            alert('Please log in to checkout');
            auth.openModal();
            return;
        }

        const address = prompt('Enter delivery address:');
        if (!address) return;

        try {
            const response = await API.createOrder(auth.user.id, address);
            if (response.order) {
                alert('Order placed successfully!');
                this.items = [];
                this.render();
                this.closeSidebar();
            }
        } catch (error) {
            console.error('Failed to place order:', error);
            alert('Failed to place order');
        }
    }
}