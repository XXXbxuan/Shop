<template>
    <main class="shop-product-page" :data-mobile-title="productPageTitle">
        <button type="button" class="shop-product-mobile-back" @click="$router.back()">
            <i class="fa-solid fa-chevron-left"></i>
        </button>

        <section class="shop-product-hero">
            <div class="shop-product-gallery">
                <div class="shop-product-gallery-card">
                    <button
                        type="button"
                        class="shop-product-like"
                        :class="{ active: favorite }"
                        aria-label="收藏商品"
                        @click="toggleFavorite"
                    >
                        <i :class="favorite ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
                    </button>

                    <button
                        v-if="activeImage"
                        type="button"
                        class="shop-product-main-image"
                        aria-label="放大商品图片"
                        @click="openImagePreview"
                    >
                        <img :src="activeImage" :alt="productName">

                        <span class="shop-product-image-zoom-mark" aria-hidden="true">
                            <i class="fa-solid fa-magnifying-glass-plus"></i>
                        </span>
                    </button>

                    <div v-else class="shop-product-image-empty">
                        <i class="fa-regular fa-image"></i>
                        <span>Tiada gambar</span>
                    </div>
                </div>

                <div v-if="productImages.length > 1" class="shop-product-thumbs">
                    <button
                        v-for="(image, index) in productImages"
                        :key="image + index"
                        type="button"
                        :class="{ active: activeImageIndex === index }"
                        @click="selectProductImage(index)"
                    >
                        <img :src="image" :alt="`${productName} ${index + 1}`">
                    </button>
                </div>
            </div>

            <article class="shop-product-summary">
                <span class="shop-product-pill">{{ productBadge }}</span>
                <h1>{{ productName }}</h1>

                <div class="shop-product-rating">
                    <span class="shop-product-stars">★★★★★</span>
                    <strong>{{ productScore }}</strong>
                    <span>/ 10.00</span>
                    <em>Disahkan pembeli</em>
                </div>

                <div class="shop-product-line"></div>

                <div class="shop-product-price-row">
                    <span>HARGA</span>
                    <strong>RM {{ displayPrice }}</strong>
                    <small>/{{ unitText }}</small>
                </div>

                <div class="shop-product-chip-row">
                    <span><i class="fa-solid fa-truck-fast"></i> Free shipping</span>
                    <span><i class="fa-solid fa-headset"></i> Customer service</span>
                    <span><i class="fa-solid fa-rotate-left"></i> Boleh dipulangkan</span>
                </div>

                <div class="shop-product-line"></div>

                <div v-if="variationGroups.length" class="shop-product-variation">
                    <div class="shop-product-variation-head">
                        <span>Variation</span>
                        <strong>{{ selectedVariationName }}</strong>
                    </div>

                    <div
                        v-for="group in variationGroups"
                        :key="group.key"
                        class="shop-product-variation-row"
                    >
                        <span>{{ group.label }}</span>

                        <div class="shop-product-variation-scroll">
                            <button
                                v-for="option in group.options"
                                :key="option.value"
                                type="button"
                                :class="{ active: selectedVariationValue(group.key) === option.value }"
                                @click="selectVariationValue(group.key, option.value)"
                            >
                                <img v-if="option.image" :src="option.image" :alt="option.label">
                                <strong>{{ option.label }}</strong>
                                <i
                                    v-if="selectedVariationValue(group.key) === option.value"
                                    class="fa-solid fa-check"
                                ></i>
                            </button>
                        </div>
                    </div>

                    <div v-if="selectedVariationDetails.length" class="shop-product-variation-info">
                        <div
                            v-for="detail in selectedVariationDetails"
                            :key="detail.label"
                        >
                            <span>{{ detail.label }}</span>
                            <strong>{{ detail.value }}</strong>
                        </div>
                    </div>
                </div>

                <p class="shop-product-shipping">{{ shippingDescription }}</p>

                <div class="shop-product-qty-row">
                    <span>Kuantiti</span>
                    <div class="shop-product-qty-control">
                        <button type="button" @click="changeQty(-1)">−</button>
                        <input v-model.number="quantity" type="number" min="1">
                        <button type="button" @click="changeQty(1)">+</button>
                    </div>
                    <small>Stok tersedia</small>
                </div>

                <div class="shop-product-total">
                    <span>Jumlah</span>
                    <strong>RM {{ totalPrice }}</strong>
                </div>

                <div class="shop-product-actions">
                    <button type="button" class="shop-product-cart" :disabled="cartSubmitting" @click="addToCart()">
                        <i class="fa-solid fa-cart-shopping"></i>
                        Masukkan ke troli
                    </button>
                    <button type="button" class="shop-product-buy" :disabled="cartSubmitting" @click="buyNow">
                        <i class="fa-solid fa-bag-shopping"></i>
                        Beli sekarang
                    </button>
                </div>

            </article>
        </section>

        <section class="shop-product-tabs-card">
            <div class="shop-product-tabs">
                <button
                    type="button"
                    :class="{ active: activeTab === 'description' }"
                    @click="activeTab = 'description'"
                >
                    Penerangan Produk
                </button>

                <button
                    type="button"
                    :class="{ active: activeTab === 'reviews' }"
                    @click="activeTab = 'reviews'"
                >
                    Penilaian Pengguna
                </button>

                <button
                    type="button"
                    :class="{ active: activeTab === 'merchant' }"
                    @click="activeTab = 'merchant'"
                >
                    Kedai
                </button>
            </div>

            <div v-if="activeTab === 'description'" class="shop-product-description">
                <h2>Penerangan Produk</h2>
                <p>{{ productDescription }}</p>
                <p v-if="productContentText && productContentText !== productDescription">{{ productContentText }}</p>

                <div class="shop-product-specs">
                    <div v-for="item in specItems" :key="item.label">
                        <span>{{ item.label }}</span>
                        <strong>{{ item.value }}</strong>
                    </div>
                </div>
            </div>

            <div v-else-if="activeTab === 'reviews'" class="shop-product-reviews">
                <div>
                    <strong>{{ productScore }}</strong>
                    <span>Skor daripada pembeli Shop Demo</span>
                </div>

                <div class="shop-product-review-tags">
                    <button type="button">Ada gambar(0)</button>
                    <button type="button">Ulasan yang baik(0)</button>
                    <button type="button">Kajian Biasa(0)</button>
                    <button type="button">Ulasan negatif(0)</button>
                </div>
            </div>

            <div v-else class="shop-product-merchant">
                <div class="shop-product-merchant-card">
                    <div class="shop-product-merchant-head">
                        <img
                            v-if="merchantLogo"
                            :src="merchantLogo"
                            :alt="merchantName"
                        >

                        <span v-else>{{ merchantInitial }}</span>

                        <div>
                            <p>SHOP DEMO SELLER</p>
                            <h2>{{ merchantName }}</h2>
                        </div>
                    </div>

                    <div class="shop-product-merchant-stats">
                        <div>
                            <strong>{{ merchantProductCount }}</strong>
                            <span>All Products</span>
                        </div>

                        <div>
                            <strong>{{ merchantFocusCount }}</strong>
                            <span>Focus On</span>
                        </div>

                        <div>
                            <strong>{{ merchantSalesCount }}</strong>
                            <span>Sales</span>
                        </div>
                    </div>

                    <button type="button" class="shop-product-merchant-visit" @click="visitMerchant">
                        <i class="fa-solid fa-store"></i>
                        Visit Store
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </section>

        <section v-if="merchantCode || merchantName" class="shop-product-mobile-merchant-card">
            <div class="shop-product-mobile-merchant-head">
                <img
                    v-if="merchantLogo"
                    :src="merchantLogo"
                    :alt="merchantName"
                >
                <span v-else>{{ merchantInitial }}</span>

                <div>
                    <p>SHOP DEMO SELLER</p>
                    <h2>{{ merchantName }}</h2>
                </div>
            </div>

            <div class="shop-product-mobile-merchant-actions">
                <button
                    type="button"
                    :class="{ active: merchantFollowed }"
                    @click="toggleMerchantFollow"
                >
                    <i :class="merchantFollowed ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
                    {{ merchantFollowed ? productText.followed : productText.follow }}
                </button>

                <button type="button" @click="visitMerchant">
                    <i class="fa-solid fa-store"></i>
                    {{ productText.visitStore }}
                </button>
            </div>
        </section>
    </main>

    <div
        v-if="imagePreviewOpen && activeImage"
        class="shop-product-image-popout"
        role="dialog"
        aria-modal="true"
        aria-label="商品图片预览"
        @click="closeImagePreview"
    >
        <button type="button" class="shop-product-image-popout-close" aria-label="关闭图片预览" @click.stop="closeImagePreview">
            <i class="fa-solid fa-xmark"></i>
        </button>

        <div class="shop-product-image-popout-card" @click.stop>
            <img :src="activeImage" :alt="productName">
        </div>
    </div>
</template>

<script>
import {
    getProductDetail,
    getFavoriteRecords,
    submitProductFavorite,
    getFollowMerchantRecords,
    submitMerchantFollow,
    addOrIncreaseCartItem,
} from '@/api/shop.js'

export default {
    name: 'ShopProductDetail',

    data() {
        return {
            product: {},
            merchant: {},
            productImages: [],
            baseProductImages: [],
            variationOptions: [],
            selectedVariationIndex: 0,
            activeImageIndex: 0,
            quantity: 1,
            activeTab: 'description',
            favorite: false,
            merchantFollowed: false,
            cartSubmitting: false,
            imagePreviewOpen: false,
        }
    },

    computed: {
        languageKey() {
            const locale = this.$i18n && this.$i18n.locale ? this.$i18n.locale : 'ms'

            if (locale === 'cn' || locale === 'zh') return 'cn'
            if (locale === 'en') return 'en'

            return 'bm'
        },

        productText() {
            const dictionary = {
                en: {
                    mobileTitle: 'Product Details',
                    follow: 'Follow',
                    followed: 'Followed',
                    visitStore: 'Visit',
                    storeUnavailable: 'Store information is unavailable',
                    storeFollowed: 'Store followed',
                    storeUnfollowed: 'Store unfollowed',
                    saveFailed: 'Failed to save store',
                    loginFirst: 'Please login first or try again',
                },
                cn: {
                    mobileTitle: '商品详情',
                    follow: '关注',
                    followed: '已关注',
                    visitStore: '访问',
                    storeUnavailable: '店铺资料暂不可用',
                    storeFollowed: '已关注店铺',
                    storeUnfollowed: '已取消关注店铺',
                    saveFailed: '保存店铺失败',
                    loginFirst: '请先登录或稍后再试',
                },
                bm: {
                    mobileTitle: 'Maklumat produk',
                    follow: 'Ikuti',
                    followed: 'Diikuti',
                    visitStore: 'Lawati',
                    storeUnavailable: 'Maklumat kedai belum tersedia',
                    storeFollowed: 'Kedai telah diikuti',
                    storeUnfollowed: 'Kedai dikeluarkan daripada ikuti',
                    saveFailed: 'Gagal menyimpan kedai',
                    loginFirst: 'Sila log masuk dahulu atau cuba lagi',
                },
            }

            return dictionary[this.languageKey] || dictionary.bm
        },

        productPageTitle() {
            return this.productText.mobileTitle
        },

        activeImage() {
            return this.productImages[this.activeImageIndex] || ''
        },

        selectedVariation() {
            return this.variationOptions[this.selectedVariationIndex] || null
        },

        selectedVariationName() {
            return this.selectedVariation ? this.selectedVariation.name : ''
        },

        variationGroups() {
            const groups = [
                { key: 'color', label: 'Color' },
                { key: 'size', label: 'Size' },
                { key: 'capacity', label: 'Capacity' },
            ]

            return groups.map((group) => {
                const options = []

                this.variationOptions.forEach((variation) => {
                    const value = variation[group.key]

                    if (!value || options.some((item) => item.value === value)) return

                    options.push({
                        value,
                        label: value,
                        image: variation.image,
                    })
                })

                return {
                    ...group,
                    options,
                }
            }).filter((group) => group.options.length)
        },

        selectedVariationDetails() {
            const variation = this.selectedVariation

            if (!variation) return []

            return [
                { label: 'Color', value: variation.color },
                { label: 'Capacity', value: variation.capacity },
                { label: 'Size', value: variation.size },
            ].filter((item) => item.value)
        },

        productName() {
            return this.product.name
                || this.product.product_name
                || this.product.title
                || this.product.goods_name
                || 'Produk Shop Demo'
        },

        shortProductName() {
            return this.productName.length > 26
                ? `${this.productName.slice(0, 26)}...`
                : this.productName
        },

        productBadge() {
            return this.product.category_name
                || this.product.category
                || this.product.product_type
                || this.shortProductName
        },

        productDescription() {
            return this.safeText(
                this.product.description
                || this.product.product_description
                || this.product.desc
                || this.product.summary
                || 'Produk ini dipaparkan dalam susunan katalog supaya maklumat produk lebih mudah dibaca.'
            )
        },

        productContentText() {
            return this.safeText(
                this.product.content
                || this.product.product_content
                || this.product.detail
                || this.product.product_detail
                || ''
            )
        },

        shippingDescription() {
            return this.safeText(
                this.product.shipping_description
                || this.product.logistic_description
                || this.product.delivery_description
                || this.product.delivery_remark
                || this.product.shipping_remark
                || 'Selepas membuat pesanan, barang akan dihantar dalam masa 24 jam. Perintah berikut adalah tertakluk kepada kawalan logistik, dan pesanan boleh dihantar ditangguhkan. Sila perhatikan maklumat logistik pesanan atau hubungi perkhidmatan pelanggan.'
            )
        },

        priceNumber() {
            return Number(
                (this.selectedVariation && this.selectedVariation.price)
                || this.product.selling_price
                || this.product.price
                || this.product.sale_price
                || this.product.product_price
                || 0
            ) || 0
        },

        displayPrice() {
            return this.priceNumber.toFixed(2).replace(/\.00$/, '')
        },

        totalPrice() {
            return (this.priceNumber * (Number(this.quantity) || 1)).toFixed(2)
        },

        unitText() {
            return (this.selectedVariation && this.selectedVariation.unit)
                || this.product.unit
                || this.product.spec
                || this.product.weight
                || '1K'
        },

        productScore() {
            const score = Number(this.product.score || this.product.rating || this.product.star || 9.3)
            return (score > 5 ? score : score * 2).toFixed(2)
        },

        specItems() {
            return [
                {
                    label: 'BERAT BERSIH',
                    value: this.product.weight || this.product.net_weight || this.product.spec || '1kg',
                },
                {
                    label: 'ASAL',
                    value: this.product.origin || this.product.country || this.product.source || 'China',
                },
                {
                    label: 'JENIS',
                    value: this.product.type || this.product.category_name || this.product.category || 'Produk',
                },
                {
                    label: 'TAMAT TEMPOH',
                    value: this.product.expiry || this.product.expired || this.product.shelf_life || '24 bulan',
                },
            ].filter((item) => item.value)
        },

        merchantName() {
            return this.merchant.shop_name
                || this.merchant.name
                || this.merchant.store_name
                || this.merchant.merchant_name
                || this.product.shop_name
                || this.product.store_name
                || 'Amazon'
        },

        merchantInitial() {
            return this.merchantName.slice(0, 1).toUpperCase()
        },

        merchantLogo() {
            return this.findMerchantLogo(this.merchant)
                || this.findMerchantLogo(this.product)
        },

        merchantProductCount() {
            return this.merchant.product_count
                || this.merchant.total_product
                || this.merchant.products
                || this.product.product_count
                || this.product.total_product
                || 560
        },

        merchantFocusCount() {
            return this.merchant.follower
                || this.merchant.follow_count
                || this.merchant.focus
                || this.merchant.focus_on
                || this.product.follower
                || 0
        },

        merchantSalesCount() {
            return this.merchant.total_sales
                || this.merchant.sales
                || this.product.total_sales
                || this.product.sales
                || 0
        },

        merchantCode() {
            return this.merchant.code
                || this.merchant.shop_code
                || this.merchant.merchant_code
                || this.product.shop_code
                || this.product.merchant_code
                || this.product.store_code
                || ''
        },
    },

    created() {
        this.loadProductDetail()
    },

    watch: {
        '$route.params.code'() {
            this.loadProductDetail()
        },
    },

    beforeUnmount() {
        this.closeImagePreview()
    },

    methods: {
        loadProductDetail() {
            const code = this.$route.params.code

            getProductDetail(code, (this.$i18n && this.$i18n.locale) || 'ms').then((value) => {
                if (!value || !value.valid) return

                const data = value.data || {}
                const detail = this.pickProductDetail(data)

                this.product = this.normalizeProduct(detail)
                this.merchant = this.pickMerchant(data, detail)
                this.baseProductImages = this.collectProductImages(detail)
                this.variationOptions = this.normalizeVariations(detail)
                this.selectedVariationIndex = 0
                this.productImages = this.getSelectedVariationImages() || this.baseProductImages
                this.activeImageIndex = 0
                this.closeImagePreview()
                this.favorite = Boolean(this.product.is_favorite || this.product.favorite)
                this.syncFavoriteStatus()
                this.syncMerchantFollowStatus()
            })
        },

        pickProductDetail(data) {
            return data.productDetail
                || data.product_detail
                || data.goodsDetail
                || data.goods_detail
                || data.thisProduct
                || data.thisDetail
                || data.detail
                || data
        },

        pickMerchant(data, detail) {
            return data.merchant
                || data.shop_detail
                || data.store
                || data.shop
                || data.thisMerchant
                || data.merchantDetail
                || detail.merchant
                || detail.shop
                || detail.store
                || detail.shop_detail
                || {}
        },

        normalizeProduct(item = {}) {
            const variation = this.firstVariation(item) || item.default || {}

            return {
                ...item,
                cart_code: this.pickCartCode(item),
                name: item.name || item.product_name || item.title || item.goods_name || 'Produk',
                selling_price: item.selling_price || variation.price || item.price || item.sale_price || item.product_price || '0.00',
                description: item.description || item.product_description || item.desc || item.summary || '',
                content: item.content || item.product_content || item.detail || item.product_detail || '',
                shipping_description: item.shipping_description || item.logistic_description || item.delivery_description || item.delivery_remark || item.shipping_remark || '',
            }
        },

        normalizeVariations(item = {}) {
            const rawVariations = this.getVariationList(item)
            const sourceVariations = rawVariations.length > 1 ? rawVariations : this.demoVariationList(item)

            return sourceVariations.map((variation, index) => {
                const images = this.collectProductImages(variation)
                const name = this.pickVariationName(variation, index)
                const code = variation.code || variation.variation_code || variation.mp_code || variation.product_cart_code || ''

                return {
                    raw: variation,
                    key: variation.code || variation.id || `${name}-${index}`,
                    code,
                    optionCode: variation.option_code || variation.demo_option_code || code || `${name}-${index}`,
                    cartCode: typeof code === 'string' && code.toUpperCase().startsWith('MP') ? code : '',
                    name,
                    color: variation.color || variation.colour || variation.option1_name || variation.product_option1_name || '',
                    capacity: variation.capacity || variation.volume || variation.option2_name || variation.product_option2_name || '',
                    size: variation.size || variation.spec || variation.specification || '',
                    unit: variation.unit || variation.spec || variation.weight || '',
                    price: variation.price || variation.selling_price || variation.sale_price || variation.product_price || '',
                    image: images[0] || '',
                    images,
                    meta: this.pickVariationMeta(variation),
                }
            }).filter((variation) => variation.name || variation.code || variation.images.length)
        },

        demoVariationList(item = {}) {
            const categoryType = this.demoVariationType(item)

            if (!categoryType) return []

            const basePrice = Number(
                item.selling_price
                || item.price
                || item.sale_price
                || item.product_price
                || (item.default && item.default.price)
                || 0
            ) || 0

            const baseImages = this.collectProductImages(item)
            const baseImage = baseImages[0] || ''

            if (categoryType === 'drink') {
                return [
                    { label: '750ml', extra: 0 },
                    { label: '1L', extra: 5 },
                    { label: '1.5L', extra: 10 },
                ].map((capacity) => ({
                    name: capacity.label,
                    capacity: capacity.label,
                    price: (basePrice + capacity.extra).toFixed(2),
                    option_code: `DEMO-DRINK-${capacity.label.replace(/\W/g, '')}`,
                    img_url_list: baseImage ? [baseImage] : [],
                    cover_img_url: baseImage,
                }))
            }

            const colors = ['Black', 'White']
            const sizes = [
                { label: 'S', extra: 0 },
                { label: 'M', extra: 0 },
                { label: 'L', extra: 3 },
            ]

            return colors.flatMap((color) => {
                return sizes.map((size) => ({
                    name: `${color} / ${size.label}`,
                    color,
                    size: size.label,
                    price: (basePrice + size.extra).toFixed(2),
                    option_code: `DEMO-CLOTHES-${color.toUpperCase()}-${size.label}`,
                    img_url_list: baseImage ? [baseImage] : [],
                    cover_img_url: baseImage,
                }))
            })
        },

        demoVariationType(item = {}) {
            const categoryText = [
                item.category_name,
                item.category,
                item.product_type,
                item.type,
                item.type_name,
                item.parent_category_name,
                item.name,
            ].filter(Boolean).join(' ').toLowerCase()

            if (/饮品|酒水|wine|drink|beverage|minuman|alcohol|beer|tea|coffee/.test(categoryText)) {
                return 'drink'
            }

            if (/服装|衣服|男士服装|女士服装|clothes|clothing|fashion|apparel|shirt|dress|pakaian/.test(categoryText)) {
                return 'clothes'
            }

            return ''
        },

        getVariationList(item = {}) {
            const candidates = [
                item.variation,
                item.variations,
                item.variationList,
                item.variation_list,
                item.productVariation,
                item.product_variation,
            ]

            for (const candidate of candidates) {
                if (Array.isArray(candidate)) return candidate
                if (candidate && typeof candidate === 'object' && Object.keys(candidate).length) return [candidate]
            }

            return []
        },

        firstVariation(item = {}) {
            return this.getVariationList(item)[0] || null
        },

        pickVariationName(variation = {}, index = 0) {
            return variation.name
                || variation.title
                || variation.option_name
                || variation.option1_name
                || variation.product_option1_name
                || variation.color
                || variation.colour
                || variation.capacity
                || variation.volume
                || variation.size
                || `Variation ${index + 1}`
        },

        pickVariationMeta(variation = {}) {
            return [
                variation.color || variation.colour || variation.option1_name || variation.product_option1_name,
                variation.capacity || variation.volume || variation.option2_name || variation.product_option2_name,
                variation.size || variation.spec || variation.specification,
            ].filter(Boolean).filter((value, index, list) => list.indexOf(value) === index).join(' / ')
        },

        selectVariation(index) {
            this.selectedVariationIndex = index
            this.productImages = this.getSelectedVariationImages() || this.baseProductImages
            this.activeImageIndex = 0
            this.closeImagePreview()
        },

        selectProductImage(index) {
            this.activeImageIndex = index
            this.closeImagePreview()
        },

        openImagePreview() {
            if (!this.activeImage) return
            this.imagePreviewOpen = true

            if (typeof document !== 'undefined') {
                document.body.classList.add('shop-product-image-popout-lock')
            }
        },

        closeImagePreview() {
            this.imagePreviewOpen = false

            if (typeof document !== 'undefined') {
                document.body.classList.remove('shop-product-image-popout-lock')
            }
        },

        selectedVariationValue(key) {
            return this.selectedVariation ? this.selectedVariation[key] || '' : ''
        },

        selectVariationValue(key, value) {
            const current = {
                color: this.selectedVariationValue('color'),
                size: this.selectedVariationValue('size'),
                capacity: this.selectedVariationValue('capacity'),
                [key]: value,
            }
            let index = this.variationOptions.findIndex((variation) => {
                return (!current.color || variation.color === current.color)
                    && (!current.size || variation.size === current.size)
                    && (!current.capacity || variation.capacity === current.capacity)
            })

            if (index < 0) {
                index = this.variationOptions.findIndex((variation) => variation[key] === value)
            }

            if (index >= 0) this.selectVariation(index)
        },

        getSelectedVariationImages() {
            const variation = this.selectedVariation

            if (!variation || !variation.images.length) return null

            return variation.images
        },

        collectProductImages(source) {
            const images = []

            this.walkProductImages(source, images)

            return [...new Set(
                images
                    .map((image) => this.getFullImageUrl(image))
                    .filter(Boolean)
                    .filter((image) => !this.isMerchantImage(image))
            )]
        },

        walkProductImages(source, images, depth = 0, parentKey = '') {
            if (!source || depth > 5) return

            if (this.shouldSkipImageBranch(parentKey)) return

            if (typeof source === 'string') {
                if (this.isImageString(source)) images.push(source)
                return
            }

            if (Array.isArray(source)) {
                source.forEach((item) => this.walkProductImages(item, images, depth + 1, parentKey))
                return
            }

            if (typeof source === 'object') {
                const imageKeys = [
                    'cover_image',
                    'cover_img',
                    'product_image',
                    'product_img',
                    'product_img_url',
                    'image',
                    'image_url',
                    'img',
                    'img_url',
                    'photo',
                    'photo_url',
                    'thumb',
                    'thumbnail',
                ]

                imageKeys.forEach((key) => {
                    if (this.isImageString(source[key])) images.push(source[key])
                })

                Object.entries(source).forEach(([key, value]) => {
                    if (this.shouldSkipImageBranch(key)) return
                    this.walkProductImages(value, images, depth + 1, key)
                })
            }
        },

        shouldSkipImageBranch(key) {
            return /logo|avatar|merchant|seller|shop|store|profile/i.test(String(key || ''))
        },

        isMerchantImage(url) {
            return /logo|merchant|seller|store|amazon/i.test(String(url || '').toLowerCase())
        },

        findMerchantLogo(source, depth = 0) {
            if (!source || depth > 4) return ''

            if (typeof source === 'string') {
                return this.isImageString(source) ? this.getFullImageUrl(source) : ''
            }

            if (Array.isArray(source)) {
                for (const item of source) {
                    const image = this.findMerchantLogo(item, depth + 1)
                    if (image) return image
                }

                return ''
            }

            if (typeof source === 'object') {
                const logoKeys = [
                    'logo_img_url',
                    'logo',
                    'shop_logo',
                    'store_logo',
                    'merchant_logo',
                    'profile_image',
                    'avatar',
                    'image',
                    'img_url',
                ]

                for (const key of logoKeys) {
                    const image = this.findMerchantLogo(source[key], depth + 1)
                    if (image) return image
                }
            }

            return ''
        },

        getFullImageUrl(url) {
            if (!url || typeof url !== 'string') return ''
            if (url.startsWith('http')) return url
            if (url.startsWith('/')) return `https://gallery.shopdemoai.xyz${url}`
            return `https://gallery.shopdemoai.xyz/${url}`
        },

        isImageString(value) {
            return typeof value === 'string' && (
                value.startsWith('http')
                || value.includes('/images/')
                || /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(value)
            )
        },

        safeText(value) {
            if (value === null || value === undefined) return ''
            return String(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
        },

        async syncFavoriteStatus() {
            const code = this.product.code
                || this.product.product_code
                || this.$route.params.code

            if (!code) return

            try {
                const value = await getFavoriteRecords({ action: '' }, (this.$i18n && this.$i18n.locale) || 'ms')

                if (!value || !value.valid || value.error) return

                const list = this.extractFavoriteList(value.data)
                this.favorite = list.some((item) => this.matchCode(item, code))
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
                data.data,
                (data.data && data.data.dataList),
                (data.data && data.data.list),
                (data.data && data.data.records),
                (data.data && data.data.rows),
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

        matchCode(item = {}, targetCode = '') {
            const codes = [
                item.code,
                item.product_code,
                item.commodity_code,
                item.goods_code,
                (item.product && item.product.code),
                (item.product && item.product.product_code),
                (item.detail && item.detail.code),
                (item.detail && item.detail.product_code),
            ].filter(Boolean).map(String)

            return codes.includes(String(targetCode))
        },

        changeQty(value) {
            const next = Number(this.quantity || 1) + value
            this.quantity = next < 1 ? 1 : next
        },

        async toggleFavorite() {
            if (!this.requireLogin()) return

            const code = this.product.code
                || this.product.product_code
                || this.$route.params.code

            if (!code) {
                this.notify('Maklumat produk belum tersedia', 'warning')
                return
            }

            const oldValue = this.favorite
            this.favorite = !this.favorite

            try {
                const value = await submitProductFavorite({ code }, (this.$i18n && this.$i18n.locale) || 'ms')

                if (!value || value.valid === false || value.error) {
                    this.favorite = oldValue
                    this.notify('Sila log masuk dahulu atau cuba lagi', 'warning')
                    return
                }

                this.notify(this.favorite ? 'Produk telah dikoleksi' : 'Produk dikeluarkan daripada koleksi')
                window.dispatchEvent(new CustomEvent('shop-favorite-updated', {
                    detail: {
                        code,
                        favorite: this.favorite,
                    },
                }))
            } catch (error) {
                this.favorite = oldValue
                this.notify('Gagal menyimpan koleksi', 'warning')
            }
        },

        async syncMerchantFollowStatus() {
            const code = this.merchantCode

            if (!code) return

            try {
                const value = await getFollowMerchantRecords({ action: '' }, (this.$i18n && this.$i18n.locale) || 'ms')

                if (!value || !value.valid || value.error) return

                const list = this.extractFavoriteList(value.data)
                this.merchantFollowed = list.some((item) => this.matchMerchantCode(item, code))
            } catch (error) {}
        },

        matchMerchantCode(item = {}, targetCode = '') {
            const codes = [
                item.code,
                item.shop_code,
                item.merchant_code,
                item.store_code,
                item.merchant && item.merchant.code,
                item.shop && item.shop.code,
                item.store && item.store.code,
            ].filter(Boolean).map(String)

            return codes.includes(String(targetCode))
        },

        async toggleMerchantFollow() {
            if (!this.requireLogin()) return

            const code = this.merchantCode

            if (!code) {
                this.notify(this.productText.storeUnavailable, 'warning')
                return
            }

            const oldValue = this.merchantFollowed
            this.merchantFollowed = !oldValue

            try {
                const value = await submitMerchantFollow({ code }, (this.$i18n && this.$i18n.locale) || 'ms')

                if (!value || value.valid === false || value.error) {
                    this.merchantFollowed = oldValue
                    this.notify(this.productText.loginFirst, 'warning')
                    return
                }

                this.notify(this.merchantFollowed ? this.productText.storeFollowed : this.productText.storeUnfollowed)
            } catch (error) {
                this.merchantFollowed = oldValue
                this.notify(this.productText.saveFailed, 'warning')
            }
        },

        visitMerchant() {
            if (!this.merchantCode) {
                this.notify(this.productText.storeUnavailable, 'warning')
                return
            }

            this.$router.push({
                name: 'ShopStore',
                params: {
                    code: this.merchantCode,
                },
            })
        },

        pickCartCode(product = {}) {
            const variation = (this.selectedVariation && this.selectedVariation.raw) || product.variation || {}
            const defaultOption = product.default || {}

            const candidates = [
                this.selectedVariation && this.selectedVariation.cartCode,
                product.cart_code,
                product.cartCode,
                product.mp_code,
                product.product_cart_code,
                product.variation_code,
                product.default_code,
                defaultOption.code,
                variation.code,
                product.product_code,
                product.code,
            ]

            for (const code of candidates) {
                if (typeof code === 'string' && code.toUpperCase().startsWith('MP')) {
                    return code
                }
            }

            return ''
        },

        async addToCart(silent = false) {
            const silentMode = silent === true

            if (!this.requireLogin()) return false

            const code = this.pickCartCode(this.product)

            if (!code) {
                if (!silentMode) this.notify('Maklumat produk belum tersedia', 'warning')
                return false
            }

            this.cartSubmitting = true

            try {
                this.rememberSelectedVariation(code)

                const value = await addOrIncreaseCartItem({
                    code,
                    quantity: Number(this.quantity) || 1,
                    product_option1_code: this.selectedVariation ? this.selectedVariation.optionCode : '',
                    product_option1_name: this.selectedVariation ? this.selectedVariation.color || this.selectedVariation.name : '',
                    product_option2_code: this.selectedVariation ? this.selectedVariation.capacity || this.selectedVariation.size : '',
                    product_option2_name: this.selectedVariation ? this.selectedVariation.capacity || this.selectedVariation.size || this.selectedVariation.meta : '',
                }, (this.$i18n && this.$i18n.locale) || 'ms')

                if (!value || value.valid === false || value.error) {
                    if (!silentMode) this.notify('Sila log masuk dahulu atau cuba lagi', 'warning')
                    return false
                }

                this.rememberSelectedVariationLine(code)

                if (!silentMode) {
                    this.notify('Produk telah dimasukkan ke troli')
                    window.dispatchEvent(new CustomEvent('shop-cart-open'))
                    window.dispatchEvent(new CustomEvent('shop-cart-refresh', {
                        detail: { open: true },
                    }))
                }

                return true
            } catch (error) {
                if (!silentMode) this.notify('Gagal memasukkan produk ke troli', 'warning')
                return false
            } finally {
                this.cartSubmitting = false
            }
        },

        rememberSelectedVariation(code) {
            if (!this.selectedVariation || typeof localStorage === 'undefined') return

            const current = JSON.parse(localStorage.getItem('shop_cart_variation_meta') || '{}')
            const meta = this.selectedVariationMeta()
            const option1 = this.selectedVariation.optionCode
            const option2 = this.selectedVariation.capacity || this.selectedVariation.size
            const productCode = this.product.code || this.product.product_code || this.$route.params.code

            current[this.cartVariationStorageKey(code, option1, option2)] = meta
            current[this.cartVariationStorageKey(productCode, option1, option2)] = meta

            localStorage.setItem('shop_cart_variation_meta', JSON.stringify(current))
        },

        rememberSelectedVariationLine(code) {
            if (!this.selectedVariation || typeof localStorage === 'undefined') return

            const current = JSON.parse(localStorage.getItem('shop_cart_variation_lines') || '{}')
            const meta = this.selectedVariationMeta()
            const option1 = this.selectedVariation.optionCode
            const option2 = this.selectedVariation.capacity || this.selectedVariation.size
            const productCode = this.product.code || this.product.product_code || this.$route.params.code
            const key = this.cartVariationStorageKey(code, option1, option2)
            const oldLine = current[key] || {}
            const quantity = Number(this.quantity) || 1
            const nextQuantity = Number(oldLine.quantity || 0) + quantity

            current[key] = {
                ...oldLine,
                ...meta,
                key,
                code,
                productCode,
                option1Code: option1,
                option2Code: option2,
                name: this.productName,
                quantity: nextQuantity,
                subtotal: Number(meta.price || 0) * nextQuantity,
            }

            localStorage.setItem('shop_cart_variation_lines', JSON.stringify(current))
        },

        selectedVariationMeta() {
            return {
                specification: this.selectedVariationDetails
                    .map((item) => `${item.label}: ${item.value}`)
                    .join(' / ') || this.selectedVariation.name,
                price: this.priceNumber,
                image: this.activeImage,
                option1: this.selectedVariation.color || this.selectedVariation.name,
                option2: this.selectedVariation.capacity || this.selectedVariation.size || '',
            }
        },

        cartVariationStorageKey(code, option1 = '', option2 = '') {
            return [code, option1, option2].filter(Boolean).join('|')
        },

        async buyNow() {
            if (!this.requireLogin()) return

            const code = this.pickCartCode(this.product)

            if (!code) {
                this.notify('Maklumat produk belum tersedia', 'warning')
                return
            }

            const success = await this.addToCart(true)

            if (!success) {
                this.notify('Sila log masuk dahulu atau cuba lagi', 'warning')
                return
            }

            const selectedInfo = {
                mode: 'buy_now',
                code,
                product_code: this.product.code || this.product.product_code || this.$route.params.code,
                variation_code: this.selectedVariation ? this.selectedVariation.code : '',
                variation_name: this.selectedVariation ? this.selectedVariation.name : '',
                quantity: Number(this.quantity) || 1,
                name: this.productName,
                price: this.priceNumber,
                created_at: Date.now(),
            }

            sessionStorage.setItem('shop_checkout_mode', 'buy_now')
            sessionStorage.setItem('shop_checkout_selected_code', code)
            sessionStorage.setItem('shop_checkout_selected_product', JSON.stringify(selectedInfo))

            window.dispatchEvent(new CustomEvent('shop-cart-refresh', {
                detail: { open: false },
            }))

            this.$router.push({
                name: 'ShopCart',
                query: {
                    mode: 'buy_now',
                    code,
                },
            })
        },

        notify(message, type = 'success') {
            if (this.$message) {
                this.$message({ message, type, duration: 1200 })
            }
        },

        isLoggedIn() {
            let token = ''

            if (this.$m && typeof this.$m.getItem === 'function') {
                token = this.$m.getItem('authSignToken')
            }

            if (!token && typeof localStorage !== 'undefined') {
                token = localStorage.getItem('template_authSignToken')
            }

            return Boolean(token)
        },

        requireLogin() {
            if (this.isLoggedIn()) return true
            window.dispatchEvent(new CustomEvent('shop-login-required'))
            return false
        },
    },
}
</script>
