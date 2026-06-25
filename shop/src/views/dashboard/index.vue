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
import ImagePlaceholder from '@/components/shop/ImagePlaceholder.vue'
import ProductCard from '@/components/shop/ProductCard.vue'
import SectionHeading from '@/components/shop/SectionHeading.vue'
import { newProducts, recommendedProducts } from './data.js'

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
