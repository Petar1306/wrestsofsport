import { categories, products, productCardTemplate } from './products.js';
import { updateCartBadge, initCartModule } from './cart.js';

const NEWSLETTER_KEY = 'wss_newsletter_emails';

function setActiveNavLink() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('[data-nav-link]');

    navLinks.forEach((link) => {
        const target = link.getAttribute('href');
        link.classList.toggle('is-active', target === page || (page === '' && target === 'index.html'));
    });
}

function initStickyNavbar() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const onScroll = () => {
        const isScrolled = window.scrollY > 16;
        header.classList.toggle('is-transparent', !isScrolled);
        header.classList.toggle('is-scrolled', isScrolled);
        if (isScrolled) header.classList.add('nav-animate');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const openBtn = document.getElementById('menuOpenBtn');
    const closeBtn = document.getElementById('menuCloseBtn');

    if (!menu || !openBtn || !closeBtn) return;

    const closeMenu = () => {
        menu.classList.remove('is-open');
        menu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const openMenu = () => {
        menu.classList.add('is-open');
        menu.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    menu.addEventListener('click', (event) => {
        if (event.target === menu) closeMenu();
    });

    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
}

function initHeroAnimation() {
    const heroItems = document.querySelectorAll('[data-hero-animate]');
    heroItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 120}ms`;
        item.classList.add('animate-hero');
    });

    const pulseBtn = document.querySelector('[data-pulse-btn]');
    if (pulseBtn) pulseBtn.classList.add('animate-pulse');
}

function initIntersectionReveals() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    targets.forEach((target) => observer.observe(target));
}

function readEmails() {
    try {
        const parsed = JSON.parse(localStorage.getItem(NEWSLETTER_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveEmail(email) {
    const emails = readEmails();
    if (!emails.includes(email)) {
        emails.push(email);
        localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(emails));
    }
}

function initNewsletterForms() {
    const forms = document.querySelectorAll('[data-newsletter-form]');
    if (!forms.length) return;

    forms.forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const input = form.querySelector('input[type="email"]');
            const message = form.querySelector('[data-form-message]');
            const email = input ? input.value.trim().toLowerCase() : '';

            if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
                if (message) message.textContent = 'Enter a valid email address.';
                return;
            }

            saveEmail(email);
            if (message) message.textContent = 'You are in. Welcome to the fight family.';
            form.reset();
        });
    });
}

function initOptionSelectors() {
    document.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-option-btn]');
        if (!btn) return;

        const group = btn.getAttribute('data-option-group');
        const value = btn.getAttribute('data-option-value');
        const scope = btn.closest('[data-product-card], [data-product-detail]');
        if (!scope) return;

        scope.querySelectorAll(`[data-option-btn][data-option-group="${group}"]`).forEach((entry) => {
            entry.classList.remove('is-active');
        });
        btn.classList.add('is-active');

        const hiddenInput = scope.querySelector(`[data-selected-${group}]`);
        if (hiddenInput) hiddenInput.value = value;
    });
}

function renderFeaturedProducts() {
    const mount = document.getElementById('featuredProducts');
    if (!mount) return;
    const featured = products.slice(0, 6);
    mount.innerHTML = featured.map((product) => productCardTemplate(product, { revealClass: 'reveal' })).join('');
}

function renderCategoryStrip() {
    const mount = document.getElementById('categoryStrip');
    if (!mount) return;

    mount.innerHTML = categories
        .filter((category) => category !== 'ALL')
        .map((category) => {
            const cover = products.find((product) => product.category === category);
            const count = products.filter((product) => product.category === category).length;
            return `
      <a class="category-card" href="shop.html?category=${encodeURIComponent(category)}" aria-label="Shop ${category}">
        <span class="category-thumb"><img src="${cover ? cover.image : ''}" alt="" loading="lazy"></span>
        <span class="category-name">${category}</span>
        <span class="category-count">${count} ${count === 1 ? 'item' : 'items'}</span>
      </a>
    `;
        })
        .join('');
}

export function initUi() {
    setActiveNavLink();
    initStickyNavbar();
    initMobileMenu();
    initHeroAnimation();
    initNewsletterForms();
    initOptionSelectors();
    renderCategoryStrip();
    renderFeaturedProducts();
    initIntersectionReveals();

    updateCartBadge();
    initCartModule();
}

document.addEventListener('DOMContentLoaded', initUi);
