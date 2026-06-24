<template>
    <main class="shop-dashboard">
        <section class="shop-container shop-hero-layout">
            <aside class="shop-category-menu">
                <div class="shop-menu-heading">
                    <span>Kategori pilihan</span>
                    <span aria-hidden="true">↗</span>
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
                    <button type="button">Kedai sekarang <span>↗</span></button>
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
                    <button type="button" aria-label="Buka promosi">↗</button>
                </article>
            </div>
        </section>

        <section id="categories" class="shop-container shop-section">
            <SectionHeading title="Kategori yang disyorkan" link="Semua kategori" />
            <div class="shop-category-grid">
                <article v-for="category in categories" :key="category.name" class="shop-category-card">
                    <ImagePlaceholder :label="category.placeholder" :src="category.image" />
                    <h3>{{ category.name }}</h3>
                    <span>Teroka sekarang ↗</span>
                </article>
            </div>
        </section>

        <section class="shop-container shop-offer-grid">
            <article class="shop-offer-card shop-offer-dark">
                <ImagePlaceholder
                    label="Gambar produk kebersihan"
                    src="https://shopdemoai.xyz/assets/banner_7-CDYNaa-R.png"
                />
                <div>
                    <p>PILIHAN HARIAN</p>
                    <h2>Keperluan peribadi,<br>lebih mudah.</h2>
                    <button type="button">Kedai sekarang</button>
                </div>
            </article>
            <article class="shop-offer-card shop-offer-orange">
                <ImagePlaceholder
                    label="Gambar kosmetik Korea"
                    src="https://shopdemoai.xyz/assets/banner_8-C7R3S6Br.png"
                />
                <div>
                    <p>PILIHAN KECANTIKAN</p>
                    <h2>Kosmetik pilihan<br>dari Korea.</h2>
                    <button type="button">Kedai sekarang</button>
                </div>
            </article>
        </section>

        <section class="shop-container shop-section">
            <SectionHeading title="Produk baru ada di rak setiap hari" link="Lihat lebih" />
            <div class="shop-filter-row">
                <button
                    v-for="filter in filters"
                    :key="filter"
                    type="button"
                    :class="{ active: activeFilter === filter }"
                    @click="activeFilter = filter"
                >
                    {{ filter }}
                </button>
            </div>

            <div class="shop-product-grid">
                <ProductCard v-for="product in products" :key="product.id" :product="product" />
            </div>
        </section>

        <section class="shop-container shop-section">
            <SectionHeading title="Kedai yang disyorkan" link="Teroka kedai" />
            <article class="shop-store-card">
                <div class="shop-store-logo">
                    <img
                        src="https://gallery.shopdemoai.xyz/merchant/2026-02-07/dcKo4eXX4URAiJyjjyb4AjIeZmiJMjo0r8vT67dA.png"
                        alt="Amazon"
                    >
                </div>
                <div class="shop-store-copy">
                    <p>KEDAI PILIHAN</p>
                    <h2>Amazon</h2>
                    <div>
                        <span>560 produk</span>
                        <span>100% ulasan baik</span>
                        <span>Penghantaran tersedia</span>
                    </div>
                </div>
                <button type="button">Lawati kedai <span>↗</span></button>
            </article>
        </section>

        <section class="shop-container shop-bottom-promo">
            <ImagePlaceholder
                label="Gambar banner kempen"
                src="https://shopdemoai.xyz/assets/banner_10-CHYWyMAK.png"
            />
            <div>
                <p>PELUANG UNTUK BERKEMBANG</p>
                <h2>Jadi rakan kongsi kami dan kongsi ganjaran sehingga $100,000.</h2>
                <span>Dapatkan komisen melalui cadangan penjual dan bina rangkaian anda bersama kami.</span>
                <button type="button">Sertai sekarang <b>↗</b></button>
            </div>
        </section>

        <button class="shop-scroll-top" type="button" aria-label="Kembali ke atas" @click="scrollTop">↑</button>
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
            <div>
                <p>PILIHAN SHOP DEMO</p>
                <h2>{{ title }}</h2>
            </div>
            <a href="#" @click.prevent>{{ link }} <span>↗</span></a>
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
                <ImagePlaceholder :label="product.placeholder" :src="product.image" />
                <button
                    type="button"
                    class="shop-favourite"
                    :class="{ active: liked }"
                    :aria-label="liked ? 'Buang daripada kegemaran' : 'Tambah ke kegemaran'"
                    @click="liked = !liked"
                >{{ liked ? '♥' : '♡' }}</button>
                <span v-if="product.badge" class="shop-product-badge">{{ product.badge }}</span>
            </div>
            <div class="shop-product-info">
                <p>{{ product.category }}</p>
                <h3>{{ product.name }}</h3>
                <div class="shop-price-row">
                    <strong>\${{ product.price }}</strong>
                    <button type="button" aria-label="Tambah ke troli">+</button>
                </div>
            </div>
        </article>
    `,
}

export default {
    name: 'DashboardPage',

    components: {
        ImagePlaceholder,
        SectionHeading,
        ProductCard,
    },

    data() {
        return {
            activeFilter: 'Semua',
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
                },
                {
                    name: 'Peralatan rumah',
                    placeholder: 'Gambar peralatan rumah',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/bxrH0LfzHMmmXscfefHvw5HCg1epIWZuLu350Igb.jpg',
                },
                {
                    name: 'Pakaian lelaki',
                    placeholder: 'Gambar pakaian lelaki',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/m4jxFuOq2N1olcBupobm9c5yVhCOOoNlfxMIvabB.jpg',
                },
                {
                    name: 'Pakaian wanita',
                    placeholder: 'Gambar pakaian wanita',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/ikpgLk1e7pIUbVcQxaQxhOiU8Ep2bL6DBdsvT720.jpg',
                },
                {
                    name: 'Aksesori telefon',
                    placeholder: 'Gambar aksesori telefon',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/fQRleG5OGf7vuCEaeRF3hlXjxlwjRIifPHtVGAIw.webp',
                },
                {
                    name: 'Aksesori komputer',
                    placeholder: 'Gambar aksesori komputer',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/G21GOOPTxbesbhODmw4mK0PDou7xl26Wu0UIh27d.jpg',
                },
                {
                    name: 'Perkakasan & alatan',
                    placeholder: 'Gambar perkakasan',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/BiBaLBYUBDWwgfdPzXMnmqGaofjoLkvlZNjyLU4Z.jpg',
                },
                {
                    name: 'Beg wanita',
                    placeholder: 'Gambar beg wanita',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/ySHAFn8sMQZ3O6Eu0fhTkVVu8ROH7Kklnrz0DXvZ.jpg',
                },
            ],
            filters: ['Semua', 'Minuman', 'Peralatan rumah', 'Pakaian lelaki', 'Pakaian wanita'],
            products: [
                {
                    id: 1,
                    category: 'MINUMAN',
                    name: 'Roceni Reserva Merlot Red Wine 500ml',
                    price: '35.07',
                    badge: 'BARU',
                    placeholder: 'Gambar Roceni Merlot',
                    image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c076af98.jpg',
                },
                {
                    id: 2,
                    category: 'MINUMAN',
                    name: 'Red Wine Merlot 750ml Clara Rosy',
                    price: '41.17',
                    badge: '',
                    placeholder: 'Gambar Red Wine Merlot',
                    image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c0517d54.jpg',
                },
                {
                    id: 3,
                    category: 'TEH',
                    name: 'Jasmine Green Tea 9601 1kg',
                    price: '9.20',
                    badge: 'POPULAR',
                    placeholder: 'Gambar Jasmine Tea',
                    image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de63b00e.jpg',
                },
                {
                    id: 4,
                    category: 'MINUMAN',
                    name: 'Wine Of Spain Marcaux Merlot 2016',
                    price: '45.88',
                    badge: '',
                    placeholder: 'Gambar Marcaux Merlot',
                    image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860c037d87c.jpg',
                },
                {
                    id: 5,
                    category: 'TEH',
                    name: 'All Kind Of Chinese Tea Gift Box',
                    price: '14.37',
                    badge: '',
                    placeholder: 'Gambar kotak teh Cina',
                    image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860de077bef.jpg',
                },
                {
                    id: 6,
                    category: 'TEH',
                    name: 'Taiwan GABA Tea Single Pack',
                    price: '11.38',
                    badge: 'BARU',
                    placeholder: 'Gambar Taiwan GABA Tea',
                    image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860df799737.jpg',
                },
                {
                    id: 7,
                    category: 'TEH',
                    name: 'Chinese Tea Series Selection',
                    price: '2.07',
                    badge: '',
                    placeholder: 'Gambar Chinese Tea Series',
                    image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860df1a8183.jpg',
                },
                {
                    id: 8,
                    category: 'MINUMAN',
                    name: 'Glinter Sparkling Beverage 350ml',
                    price: '4.02',
                    badge: 'HALAL',
                    placeholder: 'Gambar Glinter Sparkling',
                    image: 'https://gallery.shopdemoai.xyz/images/models/2025-07-09/69860e9799104.jpg',
                },
            ],
        }
    },

    methods: {
        scrollTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        },
    },
}
</script>
