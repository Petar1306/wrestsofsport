import { getCart, getCartTotal, clearCart, updateCartBadge } from './cart.js';
import { formatPrice } from './products.js';

function currency(value) {
    return formatPrice(value);
}

function shippingFor(subtotal) {
    return subtotal > 50 ? 0 : 4.99;
}

function detectCardType(cardNumber) {
    const normalized = cardNumber.replace(/\s+/g, '');
    if (/^4/.test(normalized)) return 'VISA';
    if (/^(5[1-5]|2[2-7])/.test(normalized)) return 'MASTERCARD';
    return 'CARD';
}

function formatCardNumber(value) {
    const cleaned = value.replace(/\D/g, '').slice(0, 16);
    return cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value) {
    const cleaned = value.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length < 3) return cleaned;
    return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
}

function generateOrderNumber() {
    const stamp = Date.now().toString().slice(-7);
    const rand = Math.floor(Math.random() * 900 + 100);
    return `WSS-${stamp}-${rand}`;
}

function setFieldError(input, message) {
    const container = input.closest('[data-field]');
    if (!container) return;
    const errorEl = container.querySelector('.error-text');
    if (errorEl) errorEl.textContent = message || '';
}

function validateField(input) {
    const value = input.value.trim();
    const key = input.name;

    if (input.hasAttribute('required') && !value) {
        setFieldError(input, 'Required field');
        return false;
    }

    if (key === 'email' && value && !/^\S+@\S+\.\S+$/.test(value)) {
        setFieldError(input, 'Invalid email format');
        return false;
    }

    if (key === 'phone' && value && value.replace(/\D/g, '').length < 8) {
        setFieldError(input, 'Phone number is too short');
        return false;
    }

    if (key === 'postcode' && value.length < 4) {
        setFieldError(input, 'Invalid postcode');
        return false;
    }

    if (key === 'cardNumber') {
        const numbers = value.replace(/\D/g, '');
        if (numbers.length !== 16) {
            setFieldError(input, 'Card number must be 16 digits');
            return false;
        }
    }

    if (key === 'expiry') {
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
            setFieldError(input, 'Use MM/YY format');
            return false;
        }
    }

    if (key === 'cvv' && value.replace(/\D/g, '').length < 3) {
        setFieldError(input, 'CVV must be 3 digits');
        return false;
    }

    setFieldError(input, '');
    return true;
}

function renderOrderSummary() {
    const summaryList = document.getElementById('checkoutSummaryItems');
    const subtotalEl = document.querySelector('[data-summary="subtotal"]');
    const shippingEl = document.querySelector('[data-summary="shipping"]');
    const totalEl = document.querySelector('[data-summary="total"]');

    if (!summaryList) return;

    const cart = getCart();
    const subtotal = getCartTotal();
    const shipping = shippingFor(subtotal);
    const total = subtotal + shipping;

    if (!cart.length) {
        summaryList.innerHTML = '<p class="muted">No items in cart.</p>';
    } else {
        summaryList.innerHTML = cart
            .map(
                (item) => `
        <div class="summary-row">
          <span>${item.name} x${item.quantity}</span>
          <span>${currency(item.price * item.quantity)}</span>
        </div>
      `
            )
            .join('');
    }

    if (subtotalEl) subtotalEl.textContent = currency(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : currency(shipping);
    if (totalEl) totalEl.textContent = currency(total);
}

function bindPaymentFormatting() {
    const cardInput = document.getElementById('cardNumber');
    const expiryInput = document.getElementById('expiry');
    const cvvInput = document.getElementById('cvv');
    const cardTypeEl = document.getElementById('cardType');

    if (cardInput) {
        cardInput.addEventListener('input', () => {
            cardInput.value = formatCardNumber(cardInput.value);
            if (cardTypeEl) cardTypeEl.textContent = detectCardType(cardInput.value);
        });
    }

    if (expiryInput) {
        expiryInput.addEventListener('input', () => {
            expiryInput.value = formatExpiry(expiryInput.value);
        });
    }

    if (cvvInput) {
        cvvInput.addEventListener('input', () => {
            cvvInput.value = cvvInput.value.replace(/\D/g, '').slice(0, 3);
        });
    }
}

function showSuccessScreen(orderNumber, total) {
    const wrapper = document.getElementById('checkoutWrapper');
    if (!wrapper) return;

    wrapper.innerHTML = `
    <div class="checkout-form success-screen success-pop">
      <div class="success-icon" aria-hidden="true">✓</div>
      <h2>Order Confirmed</h2>
      <p>Your demo order <strong>${orderNumber}</strong> has been placed.</p>
      <p>Order total: <strong>${currency(total)}</strong></p>
      <p class="muted">This is a university project demo store. No payment was taken and no goods will be shipped.</p>
      <a class="btn btn-primary" href="index.html" aria-label="Return to home">Back To Home</a>
    </div>
  `;
}

function bindCheckoutSubmit() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const fields = Array.from(form.querySelectorAll('input, select'));
        let isValid = true;
        fields.forEach((field) => {
            if (!validateField(field)) isValid = false;
        });

        if (!isValid) return;

        const subtotal = getCartTotal();
        const shipping = shippingFor(subtotal);
        const total = subtotal + shipping;
        const orderNumber = generateOrderNumber();

        clearCart();
        updateCartBadge();
        showSuccessScreen(orderNumber, total);
    });
}

export function initCheckoutPage() {
    const page = document.body.getAttribute('data-page');
    if (page !== 'checkout') return;

    renderOrderSummary();
    bindPaymentFormatting();
    bindCheckoutSubmit();
}

document.addEventListener('DOMContentLoaded', initCheckoutPage);
