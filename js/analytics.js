const ANALYTICS_KEY = 'wss_analytics';

function defaultAnalyticsState() {
    return {
        pageViews: {},
        productViews: {},
        addToCartEvents: 0,
        checkoutCompletions: 0,
        events: []
    };
}

function saveAnalytics(data) {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
}

export function getAnalytics() {
    try {
        const parsed = JSON.parse(localStorage.getItem(ANALYTICS_KEY) || 'null');
        if (!parsed) {
            const initial = defaultAnalyticsState();
            saveAnalytics(initial);
            return initial;
        }
        return { ...defaultAnalyticsState(), ...parsed };
    } catch {
        const reset = defaultAnalyticsState();
        saveAnalytics(reset);
        return reset;
    }
}

function pushEvent(type, payload = {}) {
    const data = getAnalytics();
    data.events.push({
        type,
        payload,
        ts: new Date().toISOString()
    });
    if (data.events.length > 250) {
        data.events = data.events.slice(-250);
    }
    saveAnalytics(data);
}

export function trackPageView(page = document.title || 'unknown') {
    const data = getAnalytics();
    data.pageViews[page] = (data.pageViews[page] || 0) + 1;
    saveAnalytics(data);
    pushEvent('page_view', { page });
}

export function trackProductView(productName) {
    if (!productName) return;
    const data = getAnalytics();
    data.productViews[productName] = (data.productViews[productName] || 0) + 1;
    saveAnalytics(data);
    pushEvent('product_view', { productName });
}

export function trackAddToCart(productName, quantity = 1) {
    const data = getAnalytics();
    data.addToCartEvents += Number(quantity) || 1;
    saveAnalytics(data);
    pushEvent('add_to_cart', { productName, quantity: Number(quantity) || 1 });
}

export function trackCheckoutCompletion(orderValue = 0) {
    const data = getAnalytics();
    data.checkoutCompletions += 1;
    saveAnalytics(data);
    pushEvent('checkout_completed', { orderValue: Number(orderValue) || 0 });
}

export function getMostViewedProduct() {
    const views = Object.entries(getAnalytics().productViews);
    if (!views.length) return 'N/A';
    views.sort((a, b) => b[1] - a[1]);
    return views[0][0];
}

export function getConversionMetrics() {
    const data = getAnalytics();
    const visits = Object.values(data.pageViews).reduce((acc, count) => acc + count, 0);
    const addToCart = data.addToCartEvents;
    const checkout = data.checkoutCompletions;
    const abandonmentRate = addToCart > 0 ? Math.max(0, ((addToCart - checkout) / addToCart) * 100) : 0;

    return {
        visits,
        addToCart,
        checkout,
        abandonmentRate: Number(abandonmentRate.toFixed(1))
    };
}

export function getFunnelData() {
    const metrics = getConversionMetrics();
    return {
        labels: ['Visits', 'Add To Cart', 'Checkout'],
        values: [metrics.visits, metrics.addToCart, metrics.checkout]
    };
}

export function renderAnalyticsDashboard() {
    const visitsEl = document.querySelector('[data-analytics="visits"]');
    const viewedEl = document.querySelector('[data-analytics="most-viewed"]');
    const abandonEl = document.querySelector('[data-analytics="abandon-rate"]');
    const funnelEl = document.querySelector('[data-analytics="funnel-values"]');
    const chartCanvas = document.getElementById('funnelChart');

    const metrics = getConversionMetrics();
    const mostViewed = getMostViewedProduct();
    const funnel = getFunnelData();

    if (visitsEl) visitsEl.textContent = String(metrics.visits);
    if (viewedEl) viewedEl.textContent = mostViewed;
    if (abandonEl) abandonEl.textContent = `${metrics.abandonmentRate}%`;
    if (funnelEl) funnelEl.textContent = `${funnel.values.join(' -> ')}`;

    if (chartCanvas && window.Chart) {
        const ctx = chartCanvas.getContext('2d');
        // Keep chart creation idempotent by destroying prior instance if present.
        if (window.wssFunnelChart) {
            window.wssFunnelChart.destroy();
        }

        window.wssFunnelChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: funnel.labels,
                datasets: [
                    {
                        label: 'Funnel',
                        data: funnel.values,
                        borderWidth: 1,
                        borderColor: '#ff1a1a',
                        backgroundColor: ['#444', '#cc0000', '#c9a84c']
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#f5f5f5'
                        },
                        grid: {
                            color: 'rgba(255,255,255,0.12)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#f5f5f5'
                        },
                        grid: {
                            color: 'rgba(255,255,255,0.06)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: '#f5f5f5'
                        }
                    }
                }
            }
        });
    }
}
