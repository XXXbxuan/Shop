<template>
    <main class="shop-dashboard">
        <section class="shop-container shop-hero-layout">
            <aside class="shop-category-menu">
                <div class="shop-menu-heading">
                    <span>Kategori pilihan</span>
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </div>
                <button v-for="item in sideCategories" :key="item" type="button">
                    <span>{{ item }}</span>
                    <span aria-hidden="true">›</span>
                </button>
                <a href="#categories">Lihat semua kategori</a>
            </aside>

            <article class="shop-hero-card">
                <ImagePlaceholder
                    label="Gambar hero utama"
                    src="https://gallery.shopdemoai.xyz/images/news/2026-02-07/KFuQlSu6EeOYttDvUXIKxSDjFbjYqVWtYVItywvR.jpg"
                />
                <div class="shop-hero-overlay">
                    <p class="shop-eyebrow">SELAMAT DATANG KE SHOP DEMO</p>
                    <h1>Temui pilihan yang terasa tepat untuk anda.</h1>
                    <p>Barangan harian, penemuan baru dan tawaran istimewa dalam satu ruang.</p>
                    <button type="button">
                        Kedai sekarang
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="shop-slider-dots" aria-hidden="true">
                    <span class="active"></span><span></span><span></span>
                </div>
            </article>

            <div class="shop-mini-promos">
                <article v-for="promo in miniPromos" :key="promo.title" class="shop-mini-promo">
                    <ImagePlaceholder :label="promo.placeholder" :src="promo.image" />
                    <div class="shop-mini-copy">
                        <p>{{ promo.category }}</p>
                        <h2>{{ promo.title }}</h2>
                    </div>
                    <button type="button" aria-label="Buka promosi">
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </button>
                </article>
            </div>
        </section>

        <section id="categories" class="shop-section shop-category-fullbleed">
            <div class="shop-container">
                <SectionHeading title="Kategori yang disyorkan" link="Semua kategori" />
            </div>

            <div class="shop-category-row">
                <article v-for="category in categories" :key="category.name" class="shop-category-strip-card">
                    <ImagePlaceholder :label="category.placeholder" :src="category.image" />
                    <div class="shop-category-strip-copy">
                        <span class="shop-category-icon">
                            <i :class="category.icon" aria-hidden="true"></i>
                        </span>
                        <h3>{{ category.name }}</h3>
                    </div>
                </article>
            </div>
        </section>

        <section class="shop-container shop-section">
            <SectionHeading title="Produk baru ada di rak setiap hari" link="Lebih" />
            <div class="shop-product-grid">
                <ProductCard v-for="product in products" :key="`new-${product.id}`" :product="product" />
            </div>
        </section>

        <section class="shop-container shop-section shop-recommended-banner-heading">
            <SectionHeading title="Produk yang disyorkan" link="" />
        </section>

        <section class="shop-archus-offer-section">
            <div class="shop-archus-offer-inner">
                <div class="shop-archus-black-area">
                    <strong class="shop-archus-number shop-archus-number-black">01</strong>

                    <div class="shop-archus-black-image">
                        <img :src="archusOffers.black.image" :alt="archusOffers.black.alt">
                    </div>

                    <div class="shop-archus-black-copy">
                        <h2>{{ archusOffers.black.title }}</h2>
                        <p class="shop-archus-subtitle">{{ archusOffers.black.subtitle }}</p>
                        <span>{{ archusOffers.black.description }}</span>

                        <button type="button">
                            Kedai sekarang
                            <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>

                <div class="shop-archus-orange-area">
                    <strong class="shop-archus-number shop-archus-number-orange">02</strong>

                    <div class="shop-archus-orange-copy">
                        <h2>{{ archusOffers.orange.title }}</h2>
                        <p class="shop-archus-subtitle">{{ archusOffers.orange.subtitle }}</p>
                        <span>{{ archusOffers.orange.description }}</span>

                        <button type="button">
                            Kedai sekarang
                            <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        </button>
                    </div>

                    <div class="shop-archus-orange-image">
                        <img :src="archusOffers.orange.image" :alt="archusOffers.orange.alt">
                    </div>
                </div>
            </div>
        </section>

        <section class="shop-container shop-section">
            <SectionHeading title="Produk yang disyorkan" link="" />
            <div class="shop-product-grid">
                <ProductCard
                    v-for="product in recommendedProducts"
                    :key="`recommended-${product.id}`"
                    :product="product"
                />
            </div>
        </section>

        <section class="shop-container shop-section">
            <SectionHeading title="Kedai yang disyorkan" link="" />
            <div class="shop-store-grid">
                <article class="shop-store-card">
                    <div class="shop-store-heading">
                        <div class="shop-store-logo">
                            <img :src="store.logo" :alt="store.name">
                        </div>
                        <h3>{{ store.name }}</h3>
                    </div>
                    <div class="shop-store-stats">
                        <div><strong>{{ store.products }}</strong><span>Produk</span></div>
                        <div><strong>{{ store.sales }}</strong><span>Jualan</span></div>
                        <div><strong>{{ store.rating }}</strong><span>Ulasan baik</span></div>
                    </div>
                    <button type="button">
                        Lawati kedai
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </button>
                </article>
            </div>
        </section>

        <section class="shop-container shop-section">
            <SectionHeading title="Cadangan panas" link="" />
            <div class="shop-product-grid">
                <ProductCard
                    v-for="product in hotProducts"
                    :key="`hot-${product.id}`"
                    :product="product"
                />
            </div>
        </section>

        <section class="shop-opportunity-stage" :class="`is-${selectedOpportunity.mode}`">
            <div v-if="selectedOpportunity.mode === 'market'" class="shop-opportunity-stage-image">
                <img
                    class="shop-opportunity-stage-bg"
                    :src="selectedOpportunity.bgImage"
                    :alt="selectedOpportunity.title"
                >
                <img
                    class="shop-opportunity-stage-figure"
                    :src="selectedOpportunity.figureImage"
                    :alt="selectedOpportunity.title"
                >
            </div>

            <div v-if="selectedOpportunity.mode === 'market'" class="shop-opportunity-stage-overlay"></div>

            <div class="shop-opportunity-side">
                <button
                    v-for="(opportunity, index) in opportunities"
                    :key="opportunity.title"
                    type="button"
                    :class="{ active: activeOpportunity === index }"
                    @click="activeOpportunity = index"
                >
                    <span>0{{ index + 1 }}</span>
                    <i :class="opportunity.icon" aria-hidden="true"></i>
                    <strong>{{ opportunity.nav }}</strong>
                </button>
            </div>

            <div class="shop-opportunity-stage-copy">
                <h2>{{ selectedOpportunity.title }}</h2>
                <p>{{ selectedOpportunity.description }}</p>
                <button v-if="selectedOpportunity.action" type="button">
                    {{ selectedOpportunity.action }}
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </button>
            </div>
        </section>

        <section class="shop-container shop-newsletter-banner">
            <div>
                <p>Melanggan berita</p>
                <h2>Berhati-hati dengan semua diskaun dan bardain!</h2>
                <span>Jangan ketinggalan menefit anda!</span>
            </div>
            <form @submit.prevent>
                <input type="email" placeholder="Masukkan e-mel anda">
                <button type="submit">
                    Langgan
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </button>
            </form>
            <span class="shop-newsletter-shape" aria-hidden="true"></span>
        </section>

        <button class="shop-scroll-top" type="button" aria-label="Kembali ke atas" @click="scrollTop">
            <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </button>
    </main>
</template>

<script>
const ImagePlaceholder = {
    name: 'ImagePlaceholder',
    props: {
        src: {
            type: String,
            default: '',
        },
        label: {
            type: String,
            default: 'Gambar akan ditambah',
        },
    },
    data() {
        return {
            imageFailed: false,
        }
    },
    template: `
        <div class="shop-image-placeholder" role="img" :aria-label="label">
            <img
                v-if="src && !imageFailed"
                :src="src"
                :alt="label"
                loading="lazy"
                @error="imageFailed = true"
            >
            <span class="shop-placeholder-icon" aria-hidden="true"></span>
            <small>{{ label }}</small>
        </div>
    `,
}

const SectionHeading = {
    name: 'SectionHeading',
    props: {
        title: {
            type: String,
            required: true,
        },
        link: {
            type: String,
            required: true,
        },
    },
    template: `
        <div class="shop-section-heading">
            <h2>{{ title }}</h2>
            <a v-if="link" href="#" @click.prevent>
                {{ link }}
                <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
            </a>
        </div>
    `,
}

const ProductCard = {
    name: 'ProductCard',
    components: { ImagePlaceholder },
    props: {
        product: {
            type: Object,
            required: true,
        },
    },
    data() {
        return {
            liked: false,
        }
    },
    template: `
        <article class="shop-product-card">
            <div class="shop-product-visual">
                <ImagePlaceholder :label="product.name" :src="product.image" />
                <button
                    type="button"
                    class="shop-favourite"
                    :class="{ active: liked }"
                    :aria-label="liked ? 'Buang daripada kegemaran' : 'Tambah ke kegemaran'"
                    @click="liked = !liked"
                >
                    <i :class="liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'" aria-hidden="true"></i>
                </button>
            </div>
            <div class="shop-product-info">
                <h3>{{ product.name }}</h3>
                <div class="shop-price-row">
                    <strong>\${{ product.price }}</strong>
                    <button type="button" aria-label="Tambah ke troli">
                        <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </article>
    `,
}

const newProducts = [
    { id: 1, price: '35.07', name: 'Roceni Reserva Merlot Red Wine 梅洛红酒 500ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c076af98.jpg' },
    { id: 2, price: '41.17', name: 'Red Wine Merlot 750ml (Clara Rosy/Baron/La Frange/Costelou)', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c0517d54.jpg' },
    { id: 3, price: '9.20', name: '茉莉花茶 9601 Jasmine Tea 9601【1kg】Scented Tea / Jasmine Green Tea / Teh Cina', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de63b00e.jpg' },
    { id: 4, price: '45.88', name: 'Wine Of Spain Marcaux Merlot 2016 750ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c037d87c.jpg' },
    { id: 5, price: '14.37', name: 'All Kind Of Chinese Tea Gift Box', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de077bef.jpg' },
    { id: 6, price: '11.38', name: '[SINGLE PACK] TAIWAN GABA TEA', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860df799737.jpg' },
    { id: 7, price: '2.07', name: 'Chinese Tea Series: Tea King / Tie Guan Yin / Jasmine / Pu Er / Chrysanthemum', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860df1a8183.jpg' },
    { id: 8, price: '4.02', name: 'HALAL Malaysia Glinter Sparkling Beverage Soft Drink 350ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860e9799104.jpg' },
    { id: 9, price: '1.26', name: 'Sprite Soft Drink Soda 250ml Sprite Lemon Lime', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860e92afba0.jpg' },
]

const recommendedProducts = [
    { id: 1, price: '14.37', name: 'All Kind Of Chinese Tea Gift Box', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de077bef.jpg' },
    { id: 2, price: '41.17', name: 'Red Wine Merlot 750ml (Clara Rosy/Baron/La Frange/Costelou)', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c0517d54.jpg' },
    { id: 3, price: '9.20', name: '茉莉花茶 9601 Jasmine Tea 9601【1kg】Scented Tea / Jasmine Green Tea / Teh Cina', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de63b00e.jpg' },
    { id: 4, price: '45.88', name: 'Wine Of Spain Marcaux Merlot 2016 750ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c037d87c.jpg' },
    { id: 5, price: '35.07', name: 'Roceni Reserva Merlot Red Wine 梅洛红酒 500ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c076af98.jpg' },
    { id: 6, price: '2.07', name: 'Chinese Tea Series: Tea King / Tie Guan Yin / Jasmine / Pu Er / Chrysanthemum', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860df1a8183.jpg' },
    { id: 7, price: '4.02', name: 'HALAL Malaysia Glinter Sparkling Beverage Soft Drink 350ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860e9799104.jpg' },
    { id: 8, price: '11.38', name: '[SINGLE PACK] TAIWAN GABA TEA', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860df799737.jpg' },
    { id: 9, price: '1.26', name: 'Sprite Soft Drink Soda 250ml Sprite Lemon Lime', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860e92afba0.jpg' },
    { id: 10, price: '72.43', name: 'Signus Wine Series 750ml (Chile Wine)', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c1850ff9.jpg' },
    { id: 11, price: '3.79', name: 'Jasmine Tea 6 packs x 8g / Scented Tea / Chinese Tea', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de444698.jpg' },
    { id: 12, price: '17.23', name: 'BOH TEA Cameron Highlands Teabag Black Tea 100S', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de9118b6.jpg' },
    { id: 13, price: '17.36', name: 'Teh Boh Cameron Highlands Tea Leaves 100g / 250g / 500g', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860dec79027.jpg' },
    { id: 14, price: '22.88', name: 'Teh Ginseng Buah Kojic Tea Herba', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860dee2f4e6.jpg' },
    { id: 15, price: '13.80', name: 'Spy Cocktail Wine 275ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c04ab046.jpg' },
    { id: 16, price: '47.03', name: 'Chile Conquistador Merlot Red Wine 2019', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c06571ce.jpg' },
    { id: 17, price: '13.74', name: 'Spy Wine Cooler Red Beverage 275ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c07b3641.jpg' },
    { id: 18, price: '46.69', name: 'Calore Chianti Classico Merlot Red Wine 750ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c0a1b088.jpg' },
    { id: 19, price: '38.98', name: 'ROCENI Reserva Merlot 375ml / 500ml Red Wine', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c0c480e4.jpg' },
    { id: 20, price: '51.75', name: 'Tempranillo Red Wine 750ml (Slight Sweet)', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c0f1d400.jpg' },
    { id: 21, price: '78.20', name: '19 CRIMES CABERNET SAUVIGNON CRIME', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c10a89ca.jpg' },
    { id: 22, price: '51.75', name: 'Vendicarlo Merlot Red Wine 750ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c151a683.jpg' },
    { id: 23, price: '43.58', name: 'Sandi Gold Merlot Red Wine 2018 750ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c16d9c9b.jpg' },
    { id: 24, price: '87.97', name: 'Richland Wines Cabernet Sauvignon / Durif / Merlot 750ml', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c189a5ef.jpg' },
    { id: 25, price: '1.72', name: 'Spring Snail Green Tea / Chinese Tea Loose Leaf Tea', image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de1bc1ce.jpg' },
]

export default {
    name: 'DashboardPage',

    components: {
        ImagePlaceholder,
        SectionHeading,
        ProductCard,
    },

    data() {
        return {
            activeOpportunity: 0,
            archusOffers: {
                black: {
                    title: 'Peribadi',
                    subtitle: 'Barang-barang kebersihan',
                    description: 'Dapatkan pilihan produk penjagaan diri dan kebersihan harian yang praktikal, selesa dan mudah dibeli.',
                    image: 'https://shopdemoai.xyz/assets/banner_7-CDYNaa-R.png',
                    alt: 'Personal care products',
                },
                orange: {
                    title: 'Kosmetik',
                    subtitle: 'Dari Korea',
                    description: 'Terokai pilihan kosmetik dan kecantikan popular dengan gaya moden, warna menarik dan kegunaan harian.',
                    image: 'https://shopdemoai.xyz/assets/banner_8-C7R3S6Br.png',
                    alt: 'Korean cosmetic products',
                },
            },
            sideCategories: [
                'Sukan & aktiviti',
                'Pakaian',
                'Haiwan peliharaan',
                'Bayi',
                'Sekolah & Pejabat',
                'Buatan tangan',
                'Taman',
            ],
            miniPromos: [
                {
                    category: 'Perabot',
                    title: 'Minimal Rose Armchair',
                    placeholder: 'Gambar kerusi',
                    image: 'https://shopdemoai.xyz/assets/banner_3-Cc-5UUSq.png',
                },
                {
                    category: 'Kamera',
                    title: 'Fujifilm Instax Mini 11',
                    placeholder: 'Gambar kamera',
                    image: 'https://shopdemoai.xyz/assets/banner_4-CYwL72EG.png',
                },
            ],
            categories: [
                {
                    name: 'Minuman',
                    placeholder: 'Gambar kategori minuman',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/jkEDsoLNQUWeVndZK9rr6LVt2EFLGMORAHBjN2To.jpg',
                    icon: 'fa-solid fa-mug-hot',
                    description: 'Minuman pilihan untuk setiap waktu, daripada teh harian hingga koleksi istimewa.',
                },
                {
                    name: 'Peralatan rumah',
                    placeholder: 'Gambar peralatan rumah',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/bxrH0LfzHMmmXscfefHvw5HCg1epIWZuLu350Igb.jpg',
                    icon: 'fa-solid fa-kitchen-set',
                    description: 'Peralatan praktikal yang membantu menjadikan rutin rumah lebih cepat dan mudah.',
                },
                {
                    name: 'Pakaian lelaki',
                    placeholder: 'Gambar pakaian lelaki',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/m4jxFuOq2N1olcBupobm9c5yVhCOOoNlfxMIvabB.jpg',
                    icon: 'fa-solid fa-shirt',
                    description: 'Gaya lelaki moden untuk kerja, hujung minggu dan setiap acara di antaranya.',
                },
                {
                    name: 'Pakaian wanita',
                    placeholder: 'Gambar pakaian wanita',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/ikpgLk1e7pIUbVcQxaQxhOiU8Ep2bL6DBdsvT720.jpg',
                    icon: 'fa-solid fa-person-dress',
                    description: 'Pilihan pakaian wanita yang segar, selesa dan mudah dipadankan.',
                },
                {
                    name: 'Aksesori telefon',
                    placeholder: 'Gambar aksesori telefon',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/fQRleG5OGf7vuCEaeRF3hlXjxlwjRIifPHtVGAIw.webp',
                    icon: 'fa-solid fa-mobile-screen-button',
                    description: 'Lindungi dan lengkapkan telefon anda dengan aksesori yang berguna.',
                },
                {
                    name: 'Aksesori komputer',
                    placeholder: 'Gambar aksesori komputer',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/G21GOOPTxbesbhODmw4mK0PDou7xl26Wu0UIh27d.jpg',
                    icon: 'fa-solid fa-computer-mouse',
                    description: 'Naik taraf ruang kerja dan permainan dengan aksesori komputer pilihan.',
                },
                {
                    name: 'Perkakasan & alatan',
                    placeholder: 'Gambar perkakasan',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/BiBaLBYUBDWwgfdPzXMnmqGaofjoLkvlZNjyLU4Z.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description: 'Alatan yang boleh diharap untuk pembaikan, projek dan kegunaan profesional.',
                },
                {
                    name: 'Beg wanita',
                    placeholder: 'Gambar beg wanita',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/ySHAFn8sMQZ3O6Eu0fhTkVVu8ROH7Kklnrz0DXvZ.jpg',
                    icon: 'fa-solid fa-bag-shopping',
                    description: 'Beg bergaya dengan ruang yang praktikal untuk kegunaan harian.',
                },
            ],
            store: {
                name: 'Amazon',
                products: 560,
                sales: 0,
                rating: '100%',
                logo: 'https://gallery.shopdemoai.xyz/merchant/2026-02-07/dcKo4eXX4URAiJyjjyb4AjIeZmiJMjo0r8vT67dA.png',
            },
            opportunities: [
                {
                    nav: 'Pasaran borong',
                    icon: 'fa-solid fa-store',
                    title: 'Mall Borong E-Commerce Rentas Sempadan',
                    description: 'Jualan jenama tidak berkesudahan',
                    action: '',
                    mode: 'market',
                    bgImage: 'https://shopdemoai.xyz/assets/banner_9-BNjCvRiq.png',
                    figureImage: 'https://shopdemoai.xyz/assets/banner_10-CHYWyMAK.png',
                },
                {
                    nav: 'Kongsi komisen',
                    icon: 'fa-solid fa-handshake',
                    title: 'Menjadi Perniagaan berkongsi komisen tertinggi $ 100,000',
                    description: 'Dapatkan komisen dengan merujuk penjual - rakan kongsi teratas membuat sehingga $ 100,000',
                    action: 'Sertailah sekarang',
                    mode: 'commission',
                    bgImage: '',
                    figureImage: '',
                },
            ],
            products: newProducts,
            recommendedProducts,
        }
    },

    computed: {
        selectedOpportunity() {
            return this.opportunities[this.activeOpportunity]
        },

        hotProducts() {
            return this.recommendedProducts
        },
    },

    methods: {
        scrollTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        },
    },
}
</script>
