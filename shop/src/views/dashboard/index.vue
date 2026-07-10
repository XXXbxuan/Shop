<template>
    <main class="shop-dashboard">
        <section class="shop-container shop-hero-layout">
            <aside class="shop-category-menu">
                <div class="shop-menu-heading">
                    <span>Kategori pilihan</span>
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </div>
                <button v-for="item in sideCategories" :key="item.code || item.name" type="button" @click="goClassification()">
                    <span>{{ item.name }}</span>
                    <span aria-hidden="true">›</span>
                </button>
                <a href="#categories" @click.prevent="goClassification()">Lihat semua kategori</a>
            </aside>

            <article v-if="activeHero" class="shop-hero-card">
                <ImagePlaceholder
                    :label="activeHero.title"
                    :src="activeHero.image"
                />

                <button
                    v-if="heroSlides.length > 1"
                    type="button"
                    class="shop-hero-slide-button prev"
                    aria-label="Slaid sebelumnya"
                    @click.stop.prevent="prevHeroSlide()"
                >
                    <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
                </button>

                <button
                    v-if="heroSlides.length > 1"
                    type="button"
                    class="shop-hero-slide-button next"
                    aria-label="Slaid seterusnya"
                    @click.stop.prevent="nextHeroSlide()"
                >
                    <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                </button>

                <div v-if="false" class="shop-hero-overlay">
                    <p class="shop-eyebrow">{{ activeHero.eyebrow }}</p>
                    <h1>{{ activeHero.title }}</h1>
                    <p>{{ activeHero.description }}</p>
                    <button type="button" @click="goToLink(activeHero.link)">
                        Kedai sekarang
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </button>
                </div>
                <div v-if="heroSlides.length > 1" class="shop-slider-dots" aria-hidden="true">
                    <button
                        v-for="(slide, index) in heroSlides"
                        :key="slide.code || index"
                        type="button"
                        :class="{ active: activeHeroIndex === index }"
                        @click.stop.prevent="selectHeroSlide(index)"
                    ></button>
                </div>
            </article>

            <div class="shop-mini-promos">
                <article
                    v-for="promo in miniPromos"
                    :key="promo.title"
                    class="shop-mini-promo"
                    @click="goCommodity()"
                >
                    <ImagePlaceholder :label="promo.placeholder" :src="promo.image" />
                    <div class="shop-mini-copy">
                        <p>{{ promo.category }}</p>
                        <h2>{{ promo.title }}</h2>
                    </div>
                    <button type="button" aria-label="Buka promosi" @click.stop="goCommodity()">
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </button>
                </article>
            </div>
        </section>

        <section id="categories" class="shop-section shop-category-fullbleed">
            <div class="shop-container">
                <SectionHeading title="Kategori yang disyorkan" link="Semua kategori" @action="goClassification" />
            </div>

            <div class="shop-category-row">
                <article
                    v-for="category in categories"
                    :key="category.code || category.name"
                    class="shop-category-strip-card"
                    @click="goCommodity(category.code)"
                >
                    <ImagePlaceholder
                            :label="category.placeholder"
                            :src="category.image"
                            fit="cover"
                        />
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
            <SectionHeading title="Produk baru ada di rak setiap hari" link="Lebih" @action="goCommodity" />
            <div class="shop-product-grid">
                <ProductCard v-for="product in products" :key="`new-${product.code || product.id}`" :product="product" @toggle-favorite="toggleFavorite" @favorite="toggleFavorite" />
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

                        <button type="button" @click="goCommodity()">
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

                        <button type="button" @click="goCommodity()">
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
                    :key="`recommended-${product.code || product.id}`"
                    :product="product"
                    @toggle-favorite="toggleFavorite"
                    @favorite="toggleFavorite"
                />
            </div>
        </section>

        <section class="shop-container shop-section">
            <SectionHeading title="Kedai yang disyorkan" link="" />
            <div class="shop-store-grid">
                <article v-if="store" class="shop-store-card">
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
                    <button type="button" @click="goStore(store)">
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
                    :key="`hot-${product.code || product.id}`"
                    :product="product"
                    @toggle-favorite="toggleFavorite"
                    @favorite="toggleFavorite"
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
                <button v-if="selectedOpportunity.action" type="button" @click="handleOpportunityAction(selectedOpportunity)">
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
            <form @submit.prevent="sendNewsletter">
                <input v-model="newsletterEmail" type="email" placeholder="Masukkan e-mel anda">
                <button type="submit">
                    Langgan
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </button>
            </form>
            <span class="shop-newsletter-shape" aria-hidden="true"></span>
        </section>

    </main>
</template>

<script>
import ImagePlaceholder from '@/components/shop/ImagePlaceholder.vue'
import ProductCard from '@/components/shop/ProductCard.vue'
import SectionHeading from '@/components/shop/SectionHeading.vue'
import {
    getDashboard,
    getFavoriteRecords,
    submitProductFavorite,
} from '@/api/shop.js'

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
            activeHeroIndex: 0,
            postData: {
                data: '',
                language: '',
            },
            heroSlides: [],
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
            sideCategories: [],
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
            categories: [],
            store: null,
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
            products: [],
            recommendedProducts: [],
            hotProductsFromApi: [],
            newsletterEmail: '',
            heroTimer: null,
        }
    },

    computed: {
        activeHero() {
            return this.heroSlides[this.activeHeroIndex] || this.heroSlides[0]
        },

        selectedOpportunity() {
            return this.opportunities[this.activeOpportunity]
        },

        hotProducts() {
            return this.hotProductsFromApi.length ? this.hotProductsFromApi : this.recommendedProducts
        },
    },

    created() {
        this.initial()
    },

    beforeUnmount() {
        this.stopHeroTimer()
    },

    methods: {
        initial() {
            var result = getDashboard(this.$i18n.locale || 'ms')

            result.then((value) => {
                var data = value.data || {}

                if (!value.valid) return

                if (data.carouselList && data.carouselList.length) {
                    this.heroSlides = data.carouselList.slice(0, 3).map((item) => this.normalizeHero(item))
                    this.activeHeroIndex = 0
                    this.startHeroTimer()
                }

                if (data.categoryList && data.categoryList.length) {
                    this.categories = data.categoryList.map((item) => this.normalizeCategory(item))
                    this.sideCategories = this.categories.slice(0, 7)
                }

                if (data.newProductList && data.newProductList.length) {
                    this.products = data.newProductList.map((item) => this.normalizeProduct(item))
                }

                if (data.preferProductList && data.preferProductList.length) {
                    this.recommendedProducts = data.preferProductList.map((item) => this.normalizeProduct(item))
                }

                if (data.hotProductList && data.hotProductList.length) {
                    this.hotProductsFromApi = data.hotProductList.map((item) => this.normalizeProduct(item))
                }

                if (data.merchantList && data.merchantList.length) {
                    this.store = this.normalizeStore(data.merchantList[0])
                }

                this.syncFavoriteStatus()
            })
        },

        startHeroTimer() {
            this.stopHeroTimer()

            if (!this.heroSlides || this.heroSlides.length <= 1) return

            this.heroTimer = window.setInterval(() => {
                this.nextHeroSlide(false)
            }, 3500)
        },

        stopHeroTimer() {
            if (!this.heroTimer) return

            window.clearInterval(this.heroTimer)
            this.heroTimer = null
        },

        selectHeroSlide(index, restartTimer = true) {
            if (!this.heroSlides.length) return

            this.activeHeroIndex = index

            if (restartTimer) {
                this.startHeroTimer()
            }
        },

        prevHeroSlide(restartTimer = true) {
            if (!this.heroSlides.length) return

            const lastIndex = this.heroSlides.length - 1
            const index = this.activeHeroIndex <= 0 ? lastIndex : this.activeHeroIndex - 1

            this.selectHeroSlide(index, restartTimer)
        },

        nextHeroSlide(restartTimer = true) {
            if (!this.heroSlides.length) return

            const index = (this.activeHeroIndex + 1) % this.heroSlides.length

            this.selectHeroSlide(index, restartTimer)
        },

        normalizeHero(item) {
            return {
                code: item.code || item.id || '',
                eyebrow: item.sub_title || item.subtitle || item.tag || 'SELAMAT DATANG KE SHOP DEMO',
                title: item.title || item.name || item.carousel_name || 'Temui pilihan yang terasa tepat untuk anda.',
                description: item.description || item.desc || item.content || 'Barangan pilihan dan tawaran istimewa.',
                image: this.findImage(item),
                link: item.link || item.url || '',
            }
        },

        normalizeCategory(item) {
            return {
                code: item.code || item.id || '',
                name: item.name || item.category_name || item.title || 'Kategori',
                placeholder: item.name || item.category_name || item.title || 'Kategori',
                image: this.findImage(item),
                icon: this.categoryIcon(item.name || item.category_name || item.title),
                description: item.description || item.desc || '',
            }
        },

        normalizeProduct(item) {
            return {
                ...item,
                code: item.code || item.product_code || item.id || '',
                id: item.id || item.code || item.product_code,
                name: item.name || item.product_name || item.title || item.productTitle || 'Produk',
                price: item.price || item.selling_price || item.sale_price || item.product_price || '0.00',
                image: this.findImage(item),
                category: item.category_name || item.category || item.type_name || 'Produk',
                liked: Boolean(item.is_favorite || item.favorite || item.liked),
                favorite: Boolean(item.is_favorite || item.favorite || item.liked),
                is_favorite: Boolean(item.is_favorite || item.favorite || item.liked),
            }
        },

        normalizeStore(item) {
            return {
                name: item.shop_name || item.name || 'Amazon',
                code: item.code || item.shop_code || item.id || '',
                products: item.product_count || item.total_product || item.products || 0,
                sales: item.total_sales || item.sales || 0,
                rating: item.good_rate || item.rating || '100%',
                logo: this.findImage(item),
            }
        },

        categoryIcon(name) {
            const value = `${name || ''}`.toLowerCase()

            if (value.includes('minum') || value.includes('tea')) return 'fa-solid fa-mug-hot'
            if (value.includes('rumah') || value.includes('home')) return 'fa-solid fa-kitchen-set'
            if (value.includes('telefon') || value.includes('phone')) return 'fa-solid fa-mobile-screen-button'
            if (value.includes('komputer') || value.includes('computer')) return 'fa-solid fa-computer-mouse'
            if (value.includes('beg') || value.includes('bag')) return 'fa-solid fa-bag-shopping'
            if (value.includes('wanita') || value.includes('woman')) return 'fa-solid fa-person-dress'
            if (value.includes('lelaki') || value.includes('men')) return 'fa-solid fa-shirt'

            return 'fa-solid fa-store'
        },

        getFullImageUrl(url) {
            if (!url || typeof url !== 'string') return ''
            if (url.startsWith('http')) return url
            if (url.startsWith('/')) return `https://gallery.shopdemoai.xyz${url}`

            return `https://gallery.shopdemoai.xyz/${url}`
        },

        findImage(source, depth = 0) {
            if (!source || depth > 5) return ''
            if (typeof source === 'string') {
                const value = source.trim()

                if ((value.startsWith('[') || value.startsWith('{')) && value.includes('.')) {
                    try {
                        const image = this.findImage(JSON.parse(value), depth + 1)
                        if (image) return image
                    } catch (error) {}
                }

                return this.isImageString(value) ? this.getFullImageUrl(value) : ''
            }
            if (Array.isArray(source)) {
                for (const item of source) {
                    const image = this.findImage(item, depth + 1)
                    if (image) return image
                }
                return ''
            }
            if (typeof source === 'object') {
                const imageKeys = [
                    'img_list',
                    'img_url_list',
                    'image_list',
                    'images',
                    'picture_list',
                    'gallery',
                    'gallery_list',
                    'product_images',
                    'default_img',
                    'default_image',
                    'img_url',
                    'image_url',
                    'product_img_url',
                    'product_image_url',
                    'cover_image',
                    'cover_img',
                    'cover_img_url',
                    'cover_url',
                    'main_img',
                    'main_img_url',
                    'thumbnail',
                    'thumbnail_url',
                    'thumb_img_url',
                    'logo_img_url',
                    'banner_img_url',
                    'pic_url',
                    'photo_url',
                    'image',
                    'imageUrl',
                    'src',
                    'url',
                    'path',
                ]
                for (const key of imageKeys) {
                    const image = this.findImage(source[key], depth + 1)
                    if (image) return image
                }
                for (const key in source) {
                    const image = this.findImage(source[key], depth + 1)
                    if (image) return image
                }
            }

            return ''
        },

        isImageString(value) {
            if (!value || typeof value !== 'string') return false

            return value.includes('gallery.shopdemoai.xyz')
                || value.includes('shopdemoai.xyz/assets/')
                || value.includes('/images/')
                || value.includes('/merchant/')
                || /\.(jpg|jpeg|png|webp|gif|svg)(\?|$)/i.test(value)
        },

        async syncFavoriteStatus() {
            const productGroups = [
                this.products,
                this.recommendedProducts,
                this.hotProductsFromApi,
            ]

            if (!productGroups.some((group) => Array.isArray(group) && group.length)) return

            try {
                const result = await getFavoriteRecords({ action: '' }, this.$i18n.locale || 'ms')

                if (!result || !result.valid || result.error) return

                const favoriteList = this.extractFavoriteList(result.data)
                const applyStatus = (product) => {
                    const code = product.code || product.product_code || product.id
                    const isFavorite = favoriteList.some((item) => this.matchFavoriteCode(item, code))

                    product.liked = isFavorite
                    product.favorite = isFavorite
                    product.is_favorite = isFavorite
                }

                productGroups.forEach((group) => {
                    if (Array.isArray(group)) group.forEach(applyStatus)
                })
            } catch (error) {}
        },

        extractFavoriteList(data = {}) {
            const candidates = [
                data.dataList,
                data.list,
                data.records,
                data.rows,
                data.tableData,
                data.aaData,
                data.productList,
                data.data,
                data.data?.dataList,
                data.data?.list,
                data.data?.records,
                data.data?.rows,
            ]

            for (const candidate of candidates) {
                if (Array.isArray(candidate)) return candidate
            }

            return this.findArray(data)
        },

        findArray(source, depth = 0) {
            if (!source || depth > 5) return []

            if (Array.isArray(source)) {
                return source
            }

            if (typeof source !== 'object') return []

            for (const value of Object.values(source)) {
                const list = this.findArray(value, depth + 1)

                if (list.length) return list
            }

            return []
        },

        matchFavoriteCode(item = {}, targetCode = '') {
            const codes = [
                item.code,
                item.product_code,
                item.commodity_code,
                item.goods_code,
                item.product?.code,
                item.product?.product_code,
                item.detail?.code,
                item.detail?.product_code,
            ].filter(Boolean).map(String)

            return codes.includes(String(targetCode))
        },

        async toggleFavorite(product) {
            const code = product.code || product.product_code || product.id

            if (!code) return

            const oldValue = Boolean(product.liked || product.favorite || product.is_favorite)
            const nextValue = !oldValue

            product.liked = nextValue
            product.favorite = nextValue
            product.is_favorite = nextValue

            try {
                const result = await submitProductFavorite({ code }, this.$i18n.locale || 'ms')

                if (!result || result.valid === false || result.error) {
                    product.liked = oldValue
                    product.favorite = oldValue
                    product.is_favorite = oldValue
                    return
                }

                window.dispatchEvent(new CustomEvent('shop-favorite-updated', {
                    detail: {
                        code,
                        favorite: nextValue,
                    },
                }))
            } catch (error) {
                product.liked = oldValue
                product.favorite = oldValue
                product.is_favorite = oldValue
            }
        },

        goToProductDetail(product) {
            const code = product.code || product.product_code || product.id

            if (!code) return

            this.$router.push({
                name: 'ShopProductDetail',
                params: { code },
            })
        },

        goCommodity(categoryCode = '') {
            this.$router.push({
                name: 'ShopCommodity',
                query: categoryCode ? { category: categoryCode } : {},
            })
        },

        goClassification() {
            this.$router.push({
                name: 'ShopClassification',
            })
        },

        handleOpportunityAction(opportunity) {
            if (opportunity && opportunity.mode === 'commission') {
                this.$router.push({
                    name: 'ShopMerchant',
                })
            }
        },

        goStore(store) {
            const code = store.code || store.shop_code || store.id || 'amazon'

            this.$router.push({
                name: 'ShopStore',
                params: { code },
            })
        },

        goToLink(link) {
            if (!link) return

            if (link.startsWith('http')) {
                window.open(link, '_blank')
                return
            }

            this.$router.push(link)
        },

        sendNewsletter() {
            if (!this.newsletterEmail) {
                this.$message({
                    message: 'Sila masukkan e-mel anda',
                    type: 'warning',
                    duration: 1200,
                })
                return
            }

            this.$message({
                message: 'Langganan berjaya',
                type: 'success',
                duration: 1200,
            })
            this.newsletterEmail = ''
        },
    },
}
</script>
