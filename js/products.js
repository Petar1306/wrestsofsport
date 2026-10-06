// WrestSofSport product catalogue.
// Each product has a real photo in assets/images/products/.
// Packs list their contents in `includes`; one size is chosen for the whole pack.

const APPAREL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const products = [
    {
        id: 1,
        slug: 'uww-training-pack',
        name: 'UWW Training Pack',
        category: 'Wrestling',
        image: 'assets/images/products/uww-training-pack.jpg',
        price: 59.99,
        badge: 'PACK',
        isPack: true,
        includes: ['T-shirt', 'Shorts', 'Baseball cap'],
        sizes: APPAREL_SIZES,
        colors: ['Grey Marl / Black'],
        shortDescription: 'Grey T-shirt, shorts and black cap with the United World Wrestling emblem.',
        description:
            'A complete training set in grey marl cotton. The T-shirt carries the United World Wrestling emblem on the chest with a small UWW badge on the back, the shorts have an elasticated waist, side pockets and a matching leg print, and the black cap has an embroidered emblem and an adjustable strap.',
        inStock: true
    },
    {
        id: 2,
        slug: 'boxing-bulgaria-pack',
        name: 'Boxing Bulgaria Championships Pack',
        category: 'Boxing',
        image: 'assets/images/products/boxing-bulgaria-pack.jpg',
        price: 59.99,
        badge: 'PACK',
        isPack: true,
        includes: ['T-shirt', 'Shorts', 'Baseball cap'],
        sizes: APPAREL_SIZES,
        colors: ['Black / Gold'],
        shortDescription: 'Black T-shirt, shorts and cap with gold "Bulgaria National Championships" print.',
        description:
            'An all-black boxing set with a gold varsity-style "BOXING – Bulgaria National Championships" print on the front of the T-shirt and "Bulgaria Championships" across the upper back. Comes with plain black training shorts and a black cap featuring the red-and-gold lion crest.',
        inStock: true
    },
    {
        id: 3,
        slug: 'kyokushin-karate-hoodie',
        name: 'Kyokushin Full Contact Karate Hoodie',
        category: 'Hoodies',
        image: 'assets/images/products/kyokushin-karate-hoodie.jpg',
        price: 44.99,
        badge: 'NEW',
        isPack: false,
        includes: [],
        sizes: APPAREL_SIZES,
        colors: ['White'],
        shortDescription: 'White pullover hoodie with brush-script Kyokushin Kai print on the front and back.',
        description:
            'A soft white pullover hoodie for the dojo and beyond. The front shows "Kyokushin Full Contact Karate" in bold brush lettering with kanji and the red kanku symbol; the back carries a vertical "Kyokushin Kai" design down the spine. Ribbed cuffs and hem, lined hood.',
        inStock: true
    },
    {
        id: 4,
        slug: 'kickboxing-muay-thai-tee',
        name: 'Kickboxing & Muay Thai T-Shirt',
        category: 'Kickboxing',
        image: 'assets/images/products/kickboxing-muay-thai-tee.jpg',
        price: 22.99,
        badge: 'NEW',
        isPack: false,
        includes: [],
        sizes: APPAREL_SIZES,
        colors: ['White'],
        shortDescription: 'White cotton tee with "Kickboxing – Muay Thai" brush print and red fighter silhouettes.',
        description:
            'A lightweight white cotton T-shirt with a diagonal "Kickboxing – Born to Win" brush-stroke print, "Muay Thai" underneath and red fighter silhouettes in action. Plain back. Ideal for training sessions or everyday wear.',
        inStock: true
    },
    {
        id: 5,
        slug: 'mma-honor-pack',
        name: 'MMA Honor Pack',
        category: 'MMA',
        image: 'assets/images/products/mma-honor-pack.jpg',
        price: 94.99,
        badge: 'PACK',
        isPack: true,
        includes: ['Zip-up hoodie', 'Joggers', 'T-shirt'],
        sizes: APPAREL_SIZES,
        colors: ['Black / Gold'],
        shortDescription: 'Zip hoodie, joggers and tee in black with gold MMA print and "Honor, Respect, Strength, Discipline".',
        description:
            'A three-piece MMA set in black. The zip-up hoodie and T-shirt have a gold pit bull badge and white MMA logo on the front, with a large gold "MMA" and the words "Honor, Respect, Strength, Discipline" on the back. The joggers carry "Bulgarian National Team" in national colours down the leg.',
        inStock: true
    },
    {
        id: 6,
        slug: 'wrestling-team-tracksuit-black',
        name: 'Wrestling Russian Team Tracksuit',
        category: 'Wrestling',
        image: 'assets/images/products/wrestling-team-tracksuit-black.jpg',
        price: 69.99,
        badge: 'PACK',
        isPack: true,
        includes: ['Hoodie', 'Joggers'],
        sizes: APPAREL_SIZES,
        colors: ['Black / Red / White'],
        shortDescription: 'Black hoodie and joggers with a bold vertical "Wrestling" print and wrestler graphic.',
        description:
            'A black fleece tracksuit with a large vertical "Wrestling – Russian Team" print in white and red running down the hoodie and the left leg of the joggers, finished with a wrestler graphic. Kangaroo pocket, elasticated cuffs and drawstring waist.',
        inStock: true
    },
    {
        id: 7,
        slug: 'wrestling-crest-tracksuit-blue',
        name: 'Levski Wrestling Tracksuit',
        category: 'Wrestling',
        image: 'assets/images/products/wrestling-crest-tracksuit-blue.jpg',
        price: 64.99,
        badge: 'PACK',
        isPack: true,
        includes: ['Crew-neck sweatshirt', 'Joggers'],
        sizes: APPAREL_SIZES,
        colors: ['Royal Blue'],
        shortDescription: 'Royal blue sweatshirt and joggers with the white crowned Levski wrestling crest.',
        description:
            'A clean royal blue tracksuit with the small white crowned Levski "Wrestling" crest on the chest and on the joggers. Crew-neck sweatshirt with ribbed cuffs and hem; joggers with elasticated waist and cuffs.',
        inStock: true
    },
    {
        id: 8,
        slug: 'bulgaria-wrestling-team-pack',
        name: 'Bulgaria Wrestling Team Pack',
        category: 'Wrestling',
        image: 'assets/images/products/bulgaria-wrestling-team-pack.jpg',
        price: 84.99,
        badge: 'PACK',
        isPack: true,
        includes: ['Hoodie', 'Joggers', 'T-shirt'],
        sizes: APPAREL_SIZES,
        colors: ['Grey Marl / Red / Black'],
        shortDescription: 'Grey hoodie, joggers and tee with "Bulgaria Wrestling Team" print and wrestlers on the back.',
        description:
            'A three-piece grey marl set. The hoodie and T-shirt read "Bulgaria Wrestling Team" on the front and show two wrestlers in stance above "Wrestling" on the back. The joggers have "Wrestling" printed down the leg and a small crest on the hip.',
        inStock: true
    },
    {
        id: 9,
        slug: 'wrestling-tee-duo',
        name: 'Wrestling Power T-Shirt Duo',
        category: 'Wrestling',
        image: 'assets/images/products/wrestling-tee-duo.jpg',
        price: 39.99,
        badge: 'PACK',
        isPack: true,
        includes: ['"Wrestling Power" grey T-shirt', 'United World Wrestling black T-shirt'],
        sizes: APPAREL_SIZES,
        colors: ['Grey + Black'],
        shortDescription: 'Two sublimated performance tees: "Wrestling Power" in grey and UWW in black.',
        description:
            'Two quick-dry performance T-shirts. The grey tee has a full-colour sublimated throw scene with paint splashes and "Wrestling Power" lettering; the black tee carries the large red United World Wrestling emblem with white text.',
        inStock: true
    },
    {
        id: 10,
        slug: 'wrestling-beanie',
        name: 'Wrestling Art Beanie',
        category: 'Wrestling',
        image: 'assets/images/products/wrestling-beanie.jpg',
        price: 16.99,
        badge: 'NEW',
        isPack: false,
        includes: [],
        sizes: ['Kids', 'Adult'],
        colors: ['Grey Multicolour'],
        shortDescription: 'Stretch-fit beanie with an all-over printed wrestling throw illustration.',
        description:
            'A lightweight stretch-jersey beanie printed all over with a hand-drawn wrestling throw in red and blue, finished with ink splashes and "Wrestling" lettering. Comfortable for warm-ups, travel and everyday wear.',
        inStock: true
    },
    {
        id: 11,
        slug: 'wrestling-crew-socks',
        name: 'Wrestling Crew Socks',
        category: 'Wrestling',
        image: 'assets/images/products/wrestling-crew-socks.jpg',
        price: 9.99,
        badge: 'NEW',
        isPack: false,
        includes: [],
        sizes: ['35-38', '39-42', '43-46'],
        colors: ['White / Blue / Red'],
        shortDescription: 'Cushioned white crew socks with blue foot and red "Wrestling" knit design.',
        description:
            'Cushioned sports crew socks in white with a royal blue heel and foot, a red "Wrestling" band at the top, two wrestlers knitted in blue and red, and "Wrestling" running down the leg. Breathable mesh panel over the instep.',
        inStock: true
    }
];

export const categories = ['ALL', 'Wrestling', 'Boxing', 'Kickboxing', 'MMA', 'Hoodies'];

export function getProductById(id) {
    return products.find((item) => item.id === Number(id));
}

export function getProductBySlug(slug) {
    return products.find((item) => item.slug === slug);
}

export function getRelatedProducts(product, limit = 4) {
    if (!product) return products.slice(0, limit);
    const related = products.filter((item) => item.category === product.category && item.id !== product.id);
    if (related.length >= limit) return related.slice(0, limit);
    const fallback = products.filter((item) => item.id !== product.id && item.category !== product.category);
    return [...related, ...fallback].slice(0, limit);
}

export function formatPrice(value) {
    return `£${value.toFixed(2)}`;
}

// Shared product card used on Home, Shop and related-products sections.
export function productCardTemplate(product, { revealClass = '' } = {}) {
    const sizeOptions = product.sizes
        .map((size) => `<option value="${size}">${size}</option>`)
        .join('');
    const includes = product.isPack
        ? `<p class="product-includes"><strong>Includes:</strong> ${product.includes.join(' · ')}</p>`
        : '';

    return `
      <article class="product-card ${revealClass}" data-product-card>
        <span class="badge ${product.isPack ? 'pack' : 'sale'}">${product.badge}</span>
        <a href="product.html?id=${product.id}" data-product-link aria-label="View ${product.name}">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
          </div>
        </a>
        <div class="product-body">
          <span class="product-tag">${product.category}</span>
          <h3 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
          <p class="product-desc">${product.shortDescription}</p>
          ${includes}
          <div class="price-row"><span class="price">${formatPrice(product.price)}</span></div>
          <label class="card-size">
            <span>Size</span>
            <select class="select" data-selected-size aria-label="Size for ${product.name}">${sizeOptions}</select>
          </label>
          <input type="hidden" value="${product.colors[0]}" data-selected-color>
          <input type="hidden" value="1" data-selected-qty>
          <button class="btn btn-primary btn-full" data-add-to-cart="${product.id}" aria-label="Add ${product.name} to cart">Add To Cart</button>
        </div>
      </article>
    `;
}
