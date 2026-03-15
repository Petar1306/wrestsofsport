import { getProductById } from './products.js';
import { trackAddToCart } from './analytics.js';

const CART_KEY = 'wss_cart';

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function getCart() {
    try {
        const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function buildItemKey(productId, size, color) {
    return `${productId}::${size || 'STD'}::${color || 'DEFAULT'}`;
}

export function addToCart(productId, size = '', color = '', quantity = 1) {
    const product = getProductById(productId);
    if (!product || !product.inStock) return false;

    const qty = Math.max(1, Number(quantity) || 1);
    const selectedSize = size || product.sizes[0] || 'STD';
    const selectedColor = color || product.colors[0] || 'Default';
    const key = buildItemKey(product.id, selectedSize, selectedColor);

    const cart = getCart();
    const existing = cart.find((item) => item.key === key);

    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            key,
            productId: product.id,
            name: product.name,
            icon: product.icon || '🥊',
            price: product.price,
            size: selectedSize,
            color: selectedColor,
            quantity: qty
        });
    }

    saveCart(cart);
    trackAddToCart(product.name, qty);
    updateCartBadge(true);
    return true;
}

export function removeFromCart(productKeyOrProductId) {
    const cart = getCart();
    const next = cart.filter((item) => item.key !== productKeyOrProductId && item.productId !== Number(productKeyOrProductId));
    saveCart(next);
    updateCartBadge();
    renderCartPage();
}

export function updateQuantity(productKey, newQty) {
    const quantity = Number(newQty);
    if (!Number.isFinite(quantity)) return;

    const cart = getCart();
    const item = cart.find((entry) => entry.key === productKey);
    if (!item) return;

    if (quantity <= 0) {
        removeFromCart(productKey);
        return;
    }

    item.quantity = Math.min(99, quantity);
    saveCart(cart);
    updateCartBadge();
    renderCartPage();
}

export function getCartTotal() {
    const total = getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
    return Number(total.toFixed(2));
}

export function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

export function clearCart() {
    saveCart([]);
    updateCartBadge();
}

function calculateShipping(subtotal) {
    return subtotal > 50 ? 0 : 4.99;
}

function currency(value) {
    return `GBP ${value.toFixed(2)}`;
}

export function updateCartBadge(animate = false) {
    const badgeEls = document.querySelectorAll('[data-cart-count]');
    const count = getCartCount();

    badgeEls.forEach((el) => {
        el.textContent = String(count);
        el.setAttribute('aria-label', `Cart items: ${count}`);
        el.classList.toggle('hidden', count === 0);
        if (animate && el.parentElement) {
            el.parentElement.classList.remove('cart-bounce');
            // Force reflow so repeated add actions retrigger animation.
            void el.parentElement.offsetWidth;
            el.parentElement.classList.add('cart-bounce');
        }
    });
}

function cartItemTemplate(item) {
    const lineTotal = item.price * item.quantity;
    return `
    <article class="cart-item" data-cart-item="${item.key}">
      <div class="product-image-placeholder" data-icon="${item.icon}" aria-hidden="true">
        <span class="product-name-overlay">${item.name}</span>
      </div>
      <div>
        <h4>${item.name}</h4>
        <p class="muted">Size: ${item.size} | Color: ${item.color}</p>
        <p class="price">${currency(item.price)}</p>
        <label class="muted" for="qty-${item.key}">Quantity</label>
        <select id="qty-${item.key}" class="select qty-select" data-qty-select="${item.key}" aria-label="Quantity for ${item.name}">
          ${Array.from({ length: 10 }, (_, i) => i + 1)
            .map((qty) => `<option value="${qty}" ${qty === item.quantity ? 'selected' : ''}>${qty}</option>`)
            .join('')}
        </select>
      </div>
      <div>
        <button class="remove-btn" data-remove-item="${item.key}" aria-label="Remove ${item.name}">x</button>
        <p class="price">${currency(lineTotal)}</p>
      </div>
    </article>
  `;
}

function summaryTemplate(subtotal) {
    const shipping = calculateShipping(subtotal);
    const total = subtotal + shipping;

    return `
    <aside class="summary" aria-label="Order summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>${currency(subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : currency(shipping)}</span></div>
      <div class="summary-row summary-total"><span>Total</span><span>${currency(total)}</span></div>
      <a class="btn btn-primary btn-full" href="checkout.html" aria-label="Proceed to checkout">Proceed to Checkout</a>
      <a class="btn btn-outline btn-full" href="shop.html" aria-label="Continue shopping">Continue Shopping</a>
    </aside>
  `;
}

export function renderCartPage() {
    const mount = document.getElementById('cartMount');
    if (!mount) return;

    const cart = getCart();
    const subtotal = getCartTotal();

    if (!cart.length) {
        mount.innerHTML = `
      <div class="empty-cart">
        <div style="font-size:3rem; margin-bottom:0.6rem;" aria-hidden="true">🥊</div>
        <h2>Your Cart Is Empty</h2>
        <p>Load up on fight gear and come back ready for war.</p>
        <a class="btn btn-primary" href="shop.html" aria-label="Shop now">Shop Now</a>
      </div>
    `;
        return;
    }

    mount.innerHTML = `
    <div class="cart-page">
      <div class="cart-items">
        ${cart.map(cartItemTemplate).join('')}
      </div>
      ${summaryTemplate(subtotal)}
    </div>
  `;
}

function bindCartEvents() {
    document.addEventListener('change', (event) => {
        const select = event.target.closest('[data-qty-select]');
        if (!select) return;
        updateQuantity(select.getAttribute('data-qty-select'), select.value);
    });

    document.addEventListener('click', (event) => {
        const removeBtn = event.target.closest('[data-remove-item]');
        if (removeBtn) {
            removeFromCart(removeBtn.getAttribute('data-remove-item'));
            return;
        }

        const addBtn = event.target.closest('[data-add-to-cart]');
        if (!addBtn) return;

        const productId = Number(addBtn.getAttribute('data-add-to-cart'));
        const scope = addBtn.closest('[data-product-card], [data-product-detail]') || document;
        const sizeInput = scope.querySelector('[data-selected-size]');
        const colorInput = scope.querySelector('[data-selected-color]');
        const qtyInput = scope.querySelector('[data-selected-qty]');

        const size = sizeInput ? sizeInput.value : '';
        const color = colorInput ? colorInput.value : '';
        const quantity = qtyInput ? Number(qtyInput.value) : 1;

        const success = addToCart(productId, size, color, quantity);
        if (success) {
            const previousText = addBtn.textContent;
            addBtn.textContent = 'Added';
            setTimeout(() => {
                addBtn.textContent = previousText;
            }, 900);
        }
    });
}

export function initCartModule() {
    updateCartBadge();
    renderCartPage();
    bindCartEvents();
}
