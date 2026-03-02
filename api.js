const API_BASE_URL = 'http://localhost:5000/api';

class API {
    static async request(endpoint, method = 'GET', data = null) {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        if (data) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static login(username, password) {
        return this.request('/auth/login', 'POST', { username, password });
    }

    static register(username, email, password, phone) {
        return this.request('/auth/register', 'POST', { username, email, password, phone });
    }

    static getProducts(categoryId = null, search = null) {
        let endpoint = '/products/';
        const params = new URLSearchParams();
        
        if (categoryId) params.append('category_id', categoryId);
        if (search) params.append('search', search);
        
        if (params.toString()) {
            endpoint += `?${params.toString()}`;
        }

        return this.request(endpoint);
    }

    static getCategories() {
        return this.request('/products/categories');
    }

    static getCart(userId) {
        return this.request(`/cart/${userId}`);
    }

    static addToCart(userId, productId, quantity) {
        return this.request('/cart/add', 'POST', { user_id: userId, product_id: productId, quantity });
    }

    static removeFromCart(itemId) {
        return this.request(`/cart/remove/${itemId}`, 'DELETE');
    }

    static updateCartItem(itemId, quantity) {
        return this.request(`/cart/update/${itemId}`, 'PUT', { quantity });
    }

    static createOrder(userId, deliveryAddress) {
        return this.request('/orders/create', 'POST', { user_id: userId, delivery_address: deliveryAddress });
    }
}