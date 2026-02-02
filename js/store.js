// Store & Cart Logic

// State
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    // updateCartUI will handle the inline rendering if container exists
});

// Render Global Store (And now inject Cart above it)
function renderGlobalStore(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Inject Cart Section BEFORE the grid if not already there
    let cartSection = document.getElementById('inline-cart-section');
    if (!cartSection) {
        cartSection = document.createElement('div');
        cartSection.id = 'inline-cart-section';
        cartSection.className = 'glass-panel cart-inline-container hidden';
        container.insertBefore(cartSection, container.firstChild);
    }

    // Render Store Grid
    const gridDiv = document.createElement('div');
    gridDiv.id = `${containerId}-grid`;
    gridDiv.className = 'product-grid';

    if (!document.getElementById(`${containerId}-grid`)) {
        const title = document.createElement('h2');
        title.style.marginBottom = '1.5rem';
        title.style.borderBottom = '2px solid var(--secondary-color)';
        title.style.display = 'inline-block';
        title.style.paddingBottom = '0.5rem';
        title.innerText = 'Online Shop';

        container.appendChild(title);
        container.appendChild(gridDiv);
    }

    const grid = document.getElementById(`${containerId}-grid`);
    grid.innerHTML = '';

    const products = JSON.parse(localStorage.getItem('products') || '[]');

    products.forEach(p => {
        let discountBadge = '';
        if (p.oldPrice && p.oldPrice > p.price) {
            const percent = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
            discountBadge = `<span class="discount-badge">-${percent}%</span>`;
        }

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${discountBadge}
            <div class="product-image-container">
                <img src="${p.images ? p.images[0] : ''}" alt="${p.name}" class="active-img" id="img-${p.id}">
                <div class="product-thumbnails">
                    ${(p.images || []).map((img, idx) => `
                        <img src="${img}" onclick="changeCardImage(${p.id}, '${img}')" class="${idx === 0 ? 'selected' : ''}">
                    `).join('')}
                </div>
            </div>
            <div class="product-details">
                <span class="product-cat">${p.category}</span>
                <h4 class="product-title" title="${p.name}">${p.name}</h4>
                <div class="product-price">
                    <span class="current-price">KES ${p.price}</span>
                    ${p.oldPrice ? `<span class="old-price">KES ${p.oldPrice}</span>` : ''}
                </div>
                
                <div style="display: flex; gap: 0.5rem; align-items: center; margin-top: auto;">
                    <input type="number" id="qty-${p.id}" value="1" min="1" 
                        style="width: 60px; padding: 0.5rem; border-radius: 0.25rem; border: 1px solid var(--glass-border); background: rgba(0,0,0,0.1); color: var(--text-main); font-weight: bold;">
                    <button class="btn btn-primary" style="flex-grow: 1;" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    updateCartUI();
}

// Cart Functions
function addToCart(id) {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const product = products.find(p => p.id === id);
    const qtyInput = document.getElementById(`qty-${id}`);
    const quantity = parseInt(qtyInput ? qtyInput.value : 1);

    if (product && quantity > 0) {
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }

        saveCart();
        updateCartUI();

        // Scroll to cart
        document.getElementById('inline-cart-section').scrollIntoView({ behavior: 'smooth' });
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function updateCartQuantity(index, newQty) {
    if (newQty < 1) return;
    cart[index].quantity = parseInt(newQty);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartSection = document.getElementById('inline-cart-section');
    if (!cartSection) return;

    if (cart.length === 0) {
        cartSection.classList.add('hidden');
        cartSection.innerHTML = '';
        return;
    }

    cartSection.classList.remove('hidden');

    let total = 0;
    cart.forEach(i => total += (i.price * (i.quantity || 1)));

    let rows = cart.map((item, index) => `
        <tr>
            <td><img src="${item.images ? item.images[0] : ''}" style="width: 40px; height: 40px; object-fit: cover;"></td>
            <td>
                ${item.name}<br>
                <small style="color: var(--text-muted);">KES ${item.price} each</small>
            </td>
            <td>
                <input type="number" value="${item.quantity || 1}" min="1" 
                    onchange="updateCartQuantity(${index}, this.value)"
                    style="width: 50px; padding: 0.25rem; border-radius: 4px; background: rgba(0,0,0,0.1); border: 1px solid var(--glass-border); color: white;">
            </td>
            <td>KES ${(item.price * (item.quantity || 1))}</td>
            <td><button class="btn btn-danger" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="removeFromCart(${index})">Remove</button></td>
        </tr>
    `).join('');

    cartSection.innerHTML = `
        <h3 style="margin-bottom: 1rem; color: var(--secondary-color);">Your Cart</h3>
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Image</th>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${rows}
            </tbody>
        </table>
        <div style="text-align: right; font-size: 1.25rem; font-weight: bold; margin-bottom: 1rem;">
            Total: KES ${total}
        </div>
        <button class="btn btn-pay-now" onclick="checkout()">Pay Now</button>
    `;
}

function checkout() {
    if (cart.length === 0) return;

    let total = 0;
    cart.forEach(i => total += (i.price * (i.quantity || 1)));

    if (typeof initiatePayment === 'function') {
        initiatePayment('mpesa', total, `ORD-${Date.now()}`).then(() => {
            cart = [];
            saveCart();
            updateCartUI();
        });
    } else {
        alert("Payment system not loaded.");
    }
}

// Helpers
window.changeCardImage = function (id, src) {
    const img = document.getElementById(`img-${id}`);
    if (img) img.src = src;
}

window.buyItem = addToCart;
