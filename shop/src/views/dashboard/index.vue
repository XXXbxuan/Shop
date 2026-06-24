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

        <section id="categories" class="shop-container shop-section">
            <SectionHeading title="Kategori yang disyorkan" link="Semua kategori" />
            <div class="shop-category-showcase">
                <div class="shop-category-grid">
                    <button
                        v-for="(category, index) in categories"
                        :key="category.name"
                        type="button"
                        class="shop-category-card"
                        :class="{ active: activeCategory === index }"
                        @click="activeCategory = index"
                    >
                        <ImagePlaceholder :label="category.placeholder" :src="category.image" />
                        <span class="shop-category-icon">
                            <i :class="category.icon" aria-hidden="true"></i>
                        </span>
                        <strong>{{ category.name }}</strong>
                    </button>
                </div>

                <article class="shop-category-detail">
                    <ImagePlaceholder
                        :key="selectedCategory.image"
                        :label="selectedCategory.placeholder"
                        :src="selectedCategory.image"
                    />
                    <div class="shop-category-detail-overlay"></div>
                    <div class="shop-category-detail-copy">
                        <span class="shop-category-detail-icon">
                            <i :class="selectedCategory.icon" aria-hidden="true"></i>
                        </span>
                        <p>KATEGORI PILIHAN</p>
                        <h2>{{ selectedCategory.name }}</h2>
                        <span>{{ selectedCategory.description }}</span>
                        <button type="button">
                            Teroka kategori
                            <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        </button>
                    </div>
                </article>
            </div>
        </section>

        <section class="shop-archus-offer-section">
    <div class="shop-archus-offer-inner">
        <div class="shop-archus-black-area">
            <div class="shop-archus-black-copy">
                <p>PILIHAN HARIAN</p>
                <h2>Keperluan peribadi,<br>lebih mudah.</h2>

                <span>
                    Penjagaan diri pilihan untuk rutin yang lebih ringkas.
                </span>

                <button type="button">
                    Kedai sekarang
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </button>
            </div>

            <div class="shop-archus-black-decoration" aria-hidden="true">
                <span class="shop-archus-orbit"></span>
                <span class="shop-archus-bottle shop-archus-bottle-one"></span>
                <span class="shop-archus-bottle shop-archus-bottle-two"></span>
            </div>

            <strong class="shop-archus-number shop-archus-number-black">01</strong>
        </div>

        <div class="shop-archus-orange-area">
            <div class="shop-archus-orange-copy">
                <p>PILIHAN KECANTIKAN</p>
                <h2>Kosmetik pilihan<br>dari Korea.</h2>

                <span>
                    Warna segar dan formula ringan untuk setiap hari.
                </span>

                <button type="button">
                    Kedai sekarang
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </button>
            </div>

            <div class="shop-archus-orange-decoration" aria-hidden="true">
                <span class="shop-archus-sun"></span>
                <span class="shop-archus-compact"></span>
                <span class="shop-archus-lipstick"></span>
            </div>

            <strong class="shop-archus-number shop-archus-number-orange">02</strong>
        </div>
    </div>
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
            <div class="shop-store-grid">
                <article v-for="store in stores" :key="store.name" class="shop-store-card">
                    <div class="shop-store-heading">
                        <div class="shop-store-logo">
                            <img v-if="store.logo" :src="store.logo" :alt="store.name">
                            <i v-else class="fa-solid fa-store" aria-hidden="true"></i>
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

        <section class="shop-container shop-opportunity-section">
            <div class="shop-opportunity-tabs">
                <p>PELUANG SHOP DEMO</p>
                <h2>Pilih cara anda berkembang.</h2>
                <button
                    v-for="(opportunity, index) in opportunities"
                    :key="opportunity.title"
                    type="button"
                    :class="{ active: activeOpportunity === index }"
                    @click="activeOpportunity = index"
                >
                    <span>0{{ index + 1 }}</span>
                    <div>
                        <strong>{{ opportunity.shortTitle }}</strong>
                        <small>{{ opportunity.caption }}</small>
                    </div>
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </button>
            </div>

            <article class="shop-opportunity-detail">
                <div class="shop-opportunity-image">
                    <ImagePlaceholder
                        :key="selectedOpportunity.image"
                        :label="selectedOpportunity.imageLabel"
                        :src="selectedOpportunity.image"
                    />
                    <span>{{ selectedOpportunity.tag }}</span>
                </div>
                <div class="shop-opportunity-copy">
                    <p>{{ selectedOpportunity.eyebrow }}</p>
                    <h2>{{ selectedOpportunity.title }}</h2>
                    <p>{{ selectedOpportunity.description }}</p>
                    <ul>
                        <li v-for="point in selectedOpportunity.points" :key="point">{{ point }}</li>
                    </ul>
                    <button type="button">
                        {{ selectedOpportunity.action }}
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </button>
                </div>
            </article>
        </section>

        <section class="shop-container shop-newsletter-banner">
            <div>
                <p>BERITA & TAWARAN</p>
                <h2>Yang terbaik, terus ke peti masuk anda.</h2>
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
            <div>
                <p>PILIHAN SHOP DEMO</p>
                <h2>{{ title }}</h2>
            </div>
            <a href="#" @click.prevent>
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
                <ImagePlaceholder :label="product.placeholder" :src="product.image" />
                <button
                    type="button"
                    class="shop-favourite"
                    :class="{ active: liked }"
                    :aria-label="liked ? 'Buang daripada kegemaran' : 'Tambah ke kegemaran'"
                    @click="liked = !liked"
                >
                    <i :class="liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'" aria-hidden="true"></i>
                </button>
                <span v-if="product.badge" class="shop-product-badge">{{ product.badge }}</span>
            </div>
            <div class="shop-product-info">
                <p>{{ product.category }}</p>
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
            activeOpportunity: 0,
            activeCategory: 0,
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
            filters: ['Semua', 'Minuman', 'Peralatan rumah', 'Pakaian lelaki', 'Pakaian wanita'],
            stores: [
                {
                    name: 'Amazon',
                    products: 560,
                    sales: 0,
                    rating: '100%',
                    logo: 'https://gallery.shopdemoai.xyz/merchant/2026-02-07/dcKo4eXX4URAiJyjjyb4AjIeZmiJMjo0r8vT67dA.png',
                },
                {
                    name: 'Richland Wines',
                    products: 84,
                    sales: 12,
                    rating: '98%',
                    logo: '',
                },
                {
                    name: "Jacob's Creek Official",
                    products: 32,
                    sales: 45,
                    rating: '100%',
                    logo: '',
                },
                {
                    name: 'HI TOP TEA Store',
                    products: 67,
                    sales: 8,
                    rating: '97%',
                    logo: '',
                },
            ],
            opportunities: [
                {
                    shortTitle: 'Pasaran borong',
                    caption: 'Akses pilihan rentas sempadan',
                    tag: 'UNTUK PEMBELI',
                    eyebrow: 'PASARAN RENTAS SEMPADAN',
                    title: 'Sumber borong yang lebih luas, dalam satu tempat.',
                    description: 'Cari produk, pembekal dan tawaran borong untuk mengembangkan pilihan perniagaan anda.',
                    points: ['Katalog pembekal antarabangsa', 'Harga borong lebih telus', 'Pilihan produk sentiasa dikemas kini'],
                    action: 'Teroka pasaran',
                    imageLabel: 'Gambar pasaran borong',
                    image: 'https://shopdemoai.xyz/assets/banner_10-CHYWyMAK.png',
                },
                {
                    shortTitle: 'Kongsi & jana',
                    caption: 'Ganjaran rakan kongsi',
                    tag: 'UNTUK RAKAN KONGSI',
                    eyebrow: 'PROGRAM PERKONGSIAN',
                    title: 'Kongsi peluang dan jana komisen sehingga $100,000.',
                    description: 'Cadangkan penjual berkualiti kepada Shop Demo dan bina pendapatan melalui rangkaian anda.',
                    points: ['Komisen berdasarkan prestasi', 'Papan pemuka kemajuan', 'Sokongan untuk rakan kongsi utama'],
                    action: 'Sertai program',
                    imageLabel: 'Gambar program perkongsian',
                    image: 'https://gallery.shopdemoai.xyz/images/news/2026-02-07/x0RbJxAEX4lkyg9Gp5Q8TLAX9uV6KGZHFvfUVQhf.jpg',
                },
                {
                    shortTitle: 'Langgan berita',
                    caption: 'Tawaran terus kepada anda',
                    tag: 'UNTUK SEMUA',
                    eyebrow: 'BERITA & PROMOSI',
                    title: 'Jangan terlepas koleksi baru dan tawaran istimewa.',
                    description: 'Terima pilihan produk, kempen bermusim dan berita penting tanpa perlu mencarinya sendiri.',
                    points: ['Diskaun terpilih', 'Pelancaran produk baru', 'Berita ringkas dan berguna'],
                    action: 'Mula melanggan',
                    imageLabel: 'Gambar berita dan promosi',
                    image: 'https://gallery.shopdemoai.xyz/images/news/2026-02-07/TsWYMyshL0Ck9kYNPof7M7CUiiYemT2LvPWPBrLe.jpg',
                },
            ],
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

    computed: {
        selectedCategory() {
            return this.categories[this.activeCategory]
        },

        selectedOpportunity() {
            return this.opportunities[this.activeOpportunity]
        },
    },

    methods: {
        scrollTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        },
    },
}
</script>
