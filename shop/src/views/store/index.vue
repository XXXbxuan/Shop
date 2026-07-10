<template>
    <main class="shop-store-page">
        <section class="shop-store-hero">
            <div class="shop-store-hero-copy">
                <div class="shop-store-identity">
                    <img v-if="store.logo" :src="store.logo" :alt="store.name">
                    <span v-else>{{ store.name.slice(0, 1) }}</span>

                    <div class="shop-store-identity-content">
                        <span class="shop-store-hero-pill">
                            <i class="fa-solid fa-store"></i>
                            SHOP DEMO SELLER
                        </span>

                        <h1>{{ store.name }}</h1>

                        <button
                            type="button"
                            class="shop-store-follow-button"
                            :class="{ active: store.followed }"
                            @click="toggleFollowStore"
                        >
                            <i :class="store.followed ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
                            {{ store.followed ? 'Telah diikuti' : 'Ikuti kedai' }}
                        </button>
                    </div>
                </div>
            </div>

            <div class="shop-store-metrics">
                <div>
                    <strong>{{ formatNumber(store.products) }}</strong>
                    <span>Semua produk</span>
                </div>

                <div>
                    <strong>{{ formatNumber(store.follower) }}</strong>
                    <span>Fokus pada</span>
                </div>

                <div>
                    <strong>{{ formatNumber(store.sales) }}</strong>
                    <span>Jumlah jualan</span>
                </div>
            </div>
        </section>

        <section class="shop-store-products">
            <div class="shop-store-section-head">
                <h2>Produk kedai</h2>
            </div>

            <div class="shop-store-panel">
                <div class="shop-store-panel-nav">
                    <div class="shop-store-product-tabs">
                        <button
                            type="button"
                            :class="{ active: activeProductTab === 'recommended' }"
                            @click="switchProductTab('recommended')"
                        >
                            Rekomendasi
                        </button>

                        <button
                            type="button"
                            :class="{ active: activeProductTab === 'all' }"
                            @click="switchProductTab('all')"
                        >
                            Semua produk
                        </button>
                    </div>

                    <div class="shop-store-toolbar">
                        <button
                            v-for="item in sortTabs"
                            :key="item.key"
                            type="button"
                            :class="{ active: isSortActive(item) }"
                            @click="changeSorting(item)"
                        >
                            <span>{{ item.label }}</span>
                            <i
                                v-if="item.sortable"
                                :class="sortIconClass(item)"
                                aria-hidden="true"
                            ></i>
                        </button>
                    </div>
                </div>

                <section v-if="loading" class="shop-store-state">
                    Loading products...
                </section>

                <section v-else-if="!displayProductList.length" class="shop-store-state">
                    <h3>Tiada rekod</h3>
                    <p>Tiada produk ditemui.</p>
                </section>

                <section v-else class="shop-store-product-list">
                    <article
                        v-for="(product, index) in displayProductList"
                        :key="product.code || product.id || index"
                        class="shop-store-product-row"
                        @click="openProduct(product)"
                    >
                        <div class="shop-store-product-number">
                            {{ productRowNumber(index) }}
                        </div>

                        <div class="shop-store-product-image">
                            <img
                                v-if="product.image"
                                :src="product.image"
                                :alt="product.name"
                            >

                            <span v-else>
                                <i class="fa-regular fa-image"></i>
                            </span>
                        </div>

                        <div class="shop-store-product-body">
                            <p>{{ productBadgeLabel(product) }}</p>
                            <h3>{{ product.name }}</h3>
                            <span>
                                Produk ini dipaparkan dalam susunan katalog supaya maklumat produk lebih mudah dibaca, dibandingkan dan dilihat.
                            </span>
                        </div>

                        <div class="shop-store-product-action">
                            <strong>{{ priceText(product.price) }}</strong>

                            <div class="shop-store-action-row">
                                <button type="button" class="shop-store-buy-now" @click.stop="buyNow(product)">
                                    Beli
                                </button>

                                <button type="button" class="shop-store-icon-button" @click.stop="addToCart(product)">
                                    <i class="fa-solid fa-cart-plus"></i>
                                </button>

                                <button
                                    type="button"
                                    class="shop-store-icon-button"
                                    :class="{ active: product.favorite }"
                                    @click.stop="toggleFavorite(product)"
                                >
                                    <i :class="product.favorite ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
                                </button>
                            </div>
                        </div>
                    </article>
                </section>
            </div>

            <div
                v-if="activeProductTab === 'all' && totalPage > 1"
                class="shop-store-pagination"
            >
                <button
                    type="button"
                    :disabled="currentPage <= 1"
                    @click="changePage(currentPage - 1)"
                >
                    ‹
                </button>

                <button
                    v-for="item in paginationItems"
                    :key="item.key"
                    type="button"
                    :class="{ active: item.value === currentPage, dots: item.dots }"
                    :disabled="item.dots"
                    @click="!item.dots && changePage(item.value)"
                >
                    {{ item.label }}
                </button>

                <button
                    type="button"
                    :disabled="currentPage >= totalPage"
                    @click="changePage(currentPage + 1)"
                >
                    ›
                </button>
            </div>
        </section>
    </main>
</template>

<script>
import {
    getDashboard,
    getFavoriteRecords,
    getFollowMerchantRecords,
    submitMerchantFollow,
    submitProductFavorite,
    addOrIncreaseCartItem,
    getProductDetail,
} from '@/api/shop.js'

export default {
    name: 'ShopStore',

    data() {
        return {
            store: {
                name: 'Amazon',
                logo: '',
                products: 560,
                follower: 0,
                sales: 0,
                code: '',
                followed: false,
            },

            recommendedProductList: [],
            allProductList: [],

            activeProductTab: 'all',
            selectedSorting: '',
            selectedSortKey: 'comprehensive',
            activeSortDirection: 'low',
            loading: false,

            currentPage: 1,
            totalPage: 1,
            totalItems: 0,
            pageSize: 12,

            sortTabs: [
                { label: 'Komprehensif', key: 'comprehensive', value: '' },
                { label: 'Jumlah jualan', key: 'sales', sortingLow: 'sales-low', sortingHigh: 'sales-high', sortable: true },
                { label: 'Harga', key: 'price', sortingLow: 'price-low', sortingHigh: 'price-high', sortable: true },
                { label: 'Baru', key: 'new', sortingLow: 'arrival-low', sortingHigh: 'arrival-high', sortable: true },
            ],
        }
    },

    computed: {
        displayProductList() {
            return this.activeProductTab === 'all'
                ? this.allProductList
                : this.recommendedProductList
        },

        merchantCode() {
            return this.$route.params.code
                || this.store.code
                || ''
        },

        currentLanguage() {
            return this.$i18n?.locale || 'en'
        },

        paginationItems() {
            const total = this.totalPage
            const current = this.currentPage
            const items = []

            const pushPage = (page) => {
                if (page >= 1 && page <= total && !items.some((item) => item.value === page)) {
                    items.push({
                        key: `page-${page}`,
                        value: page,
                        label: page,
                    })
                }
            }

            pushPage(1)

            if (current > 3) {
                items.push({
                    key: 'dots-left',
                    label: '...',
                    dots: true,
                })
            }

            pushPage(current - 1)
            pushPage(current)
            pushPage(current + 1)

            if (current < total - 2) {
                items.push({
                    key: 'dots-right',
                    label: '...',
                    dots: true,
                })
            }

            pushPage(total)

            return items
        },
    },

    created() {
        this.initial()
    },

    watch: {
        '$route.params.code'() {
            this.initial()
        },
    },

    methods: {
        async initial() {
            await this.loadDashboardStore()
            await this.loadAllProducts(1)
        },

        async loadDashboardStore() {
            try {
                const value = await getDashboard(this.currentLanguage)
                const data = value?.data || {}

                if (!value || !value.valid) return

                if (Array.isArray(data.merchantList) && data.merchantList.length) {
                    const matchedStore = this.findMatchedStore(data.merchantList)
                    this.store = this.normalizeStore(matchedStore || data.merchantList[0])
                }

                this.syncFollowStatus()

                this.recommendedProductList = this.uniqueProducts([
                    ...(data.newProductList || []),
                    ...(data.preferProductList || []),
                    ...(data.hotProductList || []),
                ].map((item, index) => this.normalizeProduct(item, index)))
                this.syncProductFavoriteStatus()
            } catch (error) {
                console.error('Store dashboard load error:', error)
            }
        },

        async loadAllProducts(page = 1) {
            this.loading = true

            try {
                const metaResponse = await this.requestStoreMeta(this.getMetaPayload())
                this.syncPagination(metaResponse)

                let response = await this.requestStoreProductList(this.getProductPayload(page))
                let list = this.extractProductList(response)

                if (page === 1 && list.length <= 1) {
                    const altResponse = await this.requestStoreProductList(this.getProductPayload(1, true))
                    const altList = this.extractProductList(altResponse)

                    if (altList.length > list.length) {
                        response = altResponse
                        list = altList
                    }
                }

                this.syncPagination(response, list.length)

                this.allProductList = this.uniqueProducts(
                    list.map((item, index) => this.normalizeProduct(item, index))
                )

                if (!this.allProductList.length) {
                    this.allProductList = [...this.recommendedProductList]
                }

                await this.syncProductFavoriteStatus()
                this.currentPage = page
            } catch (error) {
                console.error('Store product load error:', error)
                this.allProductList = [...this.recommendedProductList]
                this.totalItems = this.recommendedProductList.length
                this.totalPage = 1
                this.currentPage = 1
            } finally {
                this.loading = false
            }
        },

        getMetaPayload() {
            return {
                loadMore: false,
                lastID: '',
                totalPage: '1',
                limitPage: '1',
                pagination: '1',
                sorting: this.selectedSorting,
                merchant: this.merchantCode,
                keyword: '',
                category_code: '',
            }
        },

        getProductPayload(page = 1, forceOriginalLoadMore = false) {
            const shouldLoadMore = forceOriginalLoadMore || page > 1 || Boolean(this.selectedSorting)
            const apiPage = forceOriginalLoadMore ? 2 : page

            return {
                loadMore: shouldLoadMore,
                lastID: shouldLoadMore ? Number(apiPage === 1 ? 2 : apiPage) : '',
                totalPage: this.totalItems || this.store.products || 560,
                limitPage: this.pageSize,
                pagination: apiPage,
                sorting: this.selectedSorting,
                merchant: this.merchantCode,
                keyword: '',
                category_code: '',
            }
        },

        async requestStoreMeta(payload) {
            return this.postApi('shopping/center/ajaxTable', payload)
        },

        async requestStoreProductList(payload) {
            const paths = [
                'shopping/center/loadMore',
                'shopping/center/ajaxTable',
            ]

            let lastError = null

            for (const path of paths) {
                try {
                    const response = await this.postApi(path, payload)

                    if (response && !this.isTokenMismatchResponse(response) && response.valid !== false) {
                        return response
                    }
                } catch (error) {
                    lastError = error
                }
            }

            throw lastError || new Error('Store product request failed')
        },

        async postApi(path, payload = {}) {
            const postData = {
                data: JSON.stringify(payload),
                language: this.currentLanguage,
            }

            if (this.$m && typeof this.$m.postMethod === 'function') {
                const response = await this.$m.postMethod(path, postData)
                return this.unwrapResponse(response)
            }

            throw new Error('this.$m.postMethod is not available')
        },

        unwrapResponse(response) {
            if (!response) return response
            if (response.valid !== undefined) return response
            if (response.data && response.data.valid !== undefined) return response.data
            return response.data || response
        },

        isTokenMismatchResponse(response) {
            const source = response?.data || response || {}

            return source.error === 'error_token_mismatch'
                || source.returnMsg === 'error.api.token'
                || source.data?.returnMsg === 'error.api.token'
        },

        syncPagination(response, listLength = 0) {
            const source = response?.data || response || {}
            const nested = source.data && !Array.isArray(source.data) ? source.data : source

            const total = Number(
                nested.recordsTotal
                || nested.recordsFiltered
                || nested.total_number
                || nested.totalPage
                || source.recordsTotal
                || source.recordsFiltered
                || source.total_number
                || this.store.products
                || listLength
                || 0
            )

            if (total > 0) {
                this.totalItems = total
                this.totalPage = Math.max(1, Math.ceil(total / this.pageSize))
            }
        },

        extractProductList(response) {
            const source = response?.data || response || {}
            const directCandidates = [
                source.data,
                source.data?.data,
                source.data?.list,
                source.data?.records,
                source.data?.recordList,
                source.data?.productList,
                source.data?.product_list,
                source.list,
                source.records,
                source.recordList,
                source.productList,
                source.product_list,
            ]

            for (const candidate of directCandidates) {
                if (Array.isArray(candidate) && this.isProductArray(candidate)) {
                    return candidate
                }

                if (candidate && typeof candidate === 'object') {
                    const found = this.findProductArray(candidate)
                    if (found.length) return found
                }
            }

            return this.findProductArray(source)
        },

        findProductArray(source, depth = 0) {
            if (!source || depth > 5) return []

            if (Array.isArray(source)) {
                return this.isProductArray(source) ? source : []
            }

            if (typeof source !== 'object') return []

            for (const [key, value] of Object.entries(source)) {
                if (/category|merchant|store|shop/i.test(key)) continue

                if (Array.isArray(value) && this.isProductArray(value)) {
                    return value
                }

                if (value && typeof value === 'object') {
                    const found = this.findProductArray(value, depth + 1)
                    if (found.length) return found
                }
            }

            return []
        },

        isProductArray(list) {
            return list.some((item) => {
                if (!item || typeof item !== 'object') return false

                return Boolean(
                    item.name
                    || item.product_name
                    || item.title
                    || item.goods_name
                    || item.selling_price
                    || item.price
                    || item.cover_image
                    || item.product_img_url
                    || item.img_url
                )
            })
        },

        findMatchedStore(merchantList) {
            const routeCode = String(this.$route.params.code || '')

            return merchantList.find((item) => {
                const codes = [
                    item.code,
                    item.shop_code,
                    item.merchant_code,
                    item.store_code,
                    item.id,
                ].filter(Boolean).map(String)

                return codes.includes(routeCode)
            })
        },

        normalizeStore(item = {}) {
            return {
                ...item,
                name: item.shop_name || item.name || item.store_name || item.merchant_name || 'Amazon',
                logo: this.findImage(item),
                products: this.firstNumber([
                    item.product_count,
                    item.total_product,
                    item.products,
                    item.product_total,
                    item.total_products,
                ], 560),
                follower: this.firstNumber([
                    item.follower,
                    item.follow_count,
                    item.focus,
                    item.focus_on,
                    item.total_follow,
                ], 0),
                sales: this.firstNumber([
                    item.total_sales,
                    item.sales,
                    item.sale_count,
                    item.total_sale,
                ], 0),
                code: item.code || item.shop_code || item.merchant_code || item.store_code || item.id || this.$route.params.code || '',
                followed: Boolean(
                    item.is_follow
                    || item.is_followed
                    || item.followed
                    || item.is_favorite
                ),
            }
        },

        demoProductBadge(index = 0) {
            /*
                Demo-only fallback badge for customer presentation.
                Real backend fields still have first priority inside productBadgeLabel().
                Later backend can return discount_rate / is_hot / total_sales and this demo
                fallback will not block those real values.
            */
            const demoBadges = [
                { type: 'discount', discountRate: 12, totalSales: 0 },
                { type: 'hot', discountRate: 0, totalSales: 0 },
                { type: 'bestseller', discountRate: 0, totalSales: 368 },
            ]

            return demoBadges[Number(index) || 0] || {
                type: 'new',
                discountRate: 0,
                totalSales: 0,
            }
        },

        normalizeProduct(item = {}, index = 0) {
            const image = this.findImage(item)
            const demoBadge = this.demoProductBadge(index)

            return {
                ...item,
                id: item.id || item.code || item.product_code,
                code: item.code || item.product_code || item.id || '',
                name: item.name || item.product_name || item.title || item.goods_name || 'Produk',
                price: item.selling_price || item.price || item.sale_price || item.product_price || '0.00',
                image,
                favorite: Boolean(item.is_favorite || item.favorite),
                demo_badge_type: demoBadge.type,
                demo_discount_rate: demoBadge.discountRate,
                demo_total_sales: demoBadge.totalSales,
            }
        },

        productBadgeLabel(product = {}) {
            /*
                Priority:
                1. Real backend data
                2. Demo fallback badge for customer presentation
                3. BARU
            */
            const discountRate = Number(product.discount_rate || product.discount || product.discount_percent || 0)
            const isHot = product.is_hot === true
                || product.hot === true
                || String(product.is_hot || product.hot || '0') === '1'
            const totalSales = Number(product.total_sales || product.sales || 0)

            if (discountRate > 0) {
                return `DISKAUN ${Math.round(discountRate)}%`
            }

            if (isHot) {
                return 'HOT'
            }

            if (totalSales > 0) {
                return 'TERLARIS'
            }

            if (product.demo_badge_type === 'discount') {
                return `DISKAUN ${Math.round(Number(product.demo_discount_rate || 10))}%`
            }

            if (product.demo_badge_type === 'hot') {
                return 'HOT'
            }

            if (product.demo_badge_type === 'bestseller') {
                return 'TERLARIS'
            }

            return 'BARU'
        },

        uniqueProducts(products) {
            const usedCode = new Set()

            return products.filter((item) => {
                const code = item.code || item.id || item.name

                if (!code || usedCode.has(code)) return false

                usedCode.add(code)
                return true
            })
        },

        getFullImageUrl(url) {
            if (!url || typeof url !== 'string') return ''
            if (url.startsWith('http')) return url
            if (url.startsWith('/')) return `https://gallery.shopdemoai.xyz${url}`

            return `https://gallery.shopdemoai.xyz/${url}`
        },

        isImageString(value) {
            if (!value || typeof value !== 'string') return false

            return value.includes('gallery.shopdemoai.xyz')
                || value.includes('/images/')
                || value.includes('/merchant/')
                || /\.(jpg|jpeg|png|webp|gif|svg)(\?|$)/i.test(value)
        },

        findImage(source, depth = 0) {
            if (!source || depth > 5) return ''

            if (typeof source === 'string') {
                return this.isImageString(source) ? this.getFullImageUrl(source) : ''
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
                    'logo_img_url',
                    'logo',
                    'cover_image',
                    'cover_img_url',
                    'img_url',
                    'image_url',
                    'product_img_url',
                    'cover_img_url',
                    'image',
                    'src',
                    'url',
                    'path',
                ]

                for (const key of imageKeys) {
                    const image = this.findImage(source[key], depth + 1)
                    if (image) return image
                }
            }

            return ''
        },

        firstNumber(values, fallback = 0) {
            for (const value of values) {
                if (value === 0 || value === '0') return 0

                const number = Number(value)
                if (!Number.isNaN(number) && value !== '' && value !== null && value !== undefined) {
                    return number
                }
            }

            return fallback
        },

        formatNumber(value) {
            const number = Number(value || 0)
            return Number.isNaN(number) ? value : number.toLocaleString('en-US')
        },

        priceText(value) {
            const number = Number(value || 0)
            if (Number.isNaN(number)) return `$${value}`
            return `$${number.toFixed(2)}`
        },

        productRowNumber(index) {
            const base = this.activeProductTab === 'all'
                ? (this.currentPage - 1) * this.pageSize
                : 0

            return String(base + index + 1).padStart(2, '0')
        },

        switchProductTab(tab) {
            this.activeProductTab = tab

            if (tab === 'all' && !this.allProductList.length) {
                this.loadAllProducts(1)
            }
        },

        changeSorting(item) {
            if (this.selectedSortKey === item.key && item.sortable) {
                this.activeSortDirection = this.activeSortDirection === 'low' ? 'high' : 'low'
            } else {
                this.selectedSortKey = item.key
                // Sales should show top-selling products first on the first tap.
                // API logic is preserved: selectedSorting will become sales-high.
                this.activeSortDirection = item.key === 'sales' ? 'high' : 'low'
            }

            this.selectedSorting = item.sortable
                ? (this.activeSortDirection === 'high' ? item.sortingHigh : item.sortingLow)
                : (item.value || '')
            this.activeProductTab = 'all'
            this.loadAllProducts(1)
        },

        isSortActive(item) {
            return this.selectedSortKey === item.key
        },

        sortIconClass(item) {
            if (!this.isSortActive(item)) return 'fa-light fa-arrow-down-arrow-up'

            return this.activeSortDirection === 'high'
                ? 'fa-solid fa-arrow-up-wide-short'
                : 'fa-solid fa-arrow-down-short-wide'
        },

        changePage(page) {
            if (page < 1 || page > this.totalPage || page === this.currentPage) return
            this.loadAllProducts(page)
        },

        openProduct(product) {
            const code = product.code || product.product_code || product.id
            if (!code) return

            this.$router.push({
                name: 'ShopProductDetail',
                params: {
                    code,
                },
            })
        },

        async syncFollowStatus() {
            const code = this.merchantCode || this.store.code

            if (!code) return

            try {
                const value = await getFollowMerchantRecords({ action: '' }, this.currentLanguage)

                if (!value || !value.valid || value.error) return

                const list = this.extractFollowList(value.data)
                this.store.followed = list.some((item) => this.matchStoreCode(item, code))
            } catch (error) {}
        },

        extractFollowList(data = {}) {
            const candidates = [
                data.dataList,
                data.list,
                data.records,
                data.rows,
                data.tableData,
                data.aaData,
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

        matchStoreCode(item = {}, targetCode = '') {
            const codes = [
                item.code,
                item.shop_code,
                item.merchant_code,
                item.store_code,
                item.merchant?.code,
                item.shop?.code,
                item.store?.code,
            ].filter(Boolean).map(String)

            return codes.includes(String(targetCode))
        },

        async toggleFollowStore() {
            if (!this.requireLogin()) return

            const code = this.merchantCode || this.store.code

            if (!code) {
                this.notify('Maklumat kedai belum tersedia', 'warning')
                return
            }

            const oldValue = this.store.followed
            const oldFollower = Number(this.store.follower || 0)

            this.store.followed = !oldValue
            this.store.follower = Math.max(0, oldFollower + (this.store.followed ? 1 : -1))

            try {
                const value = await submitMerchantFollow({ code }, this.currentLanguage)

                if (!value || value.valid === false || value.error) {
                    this.store.followed = oldValue
                    this.store.follower = oldFollower
                    this.notify('Sila log masuk dahulu atau cuba lagi', 'warning')
                    return
                }

                this.notify(this.store.followed ? 'Kedai telah diikuti' : 'Kedai dikeluarkan daripada ikuti')
            } catch (error) {
                this.store.followed = oldValue
                this.store.follower = oldFollower
                this.notify('Gagal menyimpan kedai', 'warning')
            }
        },

        async addToCart(product) {
            if (!this.requireLogin()) return

            const code = await this.resolveCartProductCode(product)

            if (!code) {
                this.notify('Maklumat produk belum tersedia', 'warning')
                return
            }

            try {
                const value = await addOrIncreaseCartItem({ code, quantity: 1 }, this.currentLanguage)

                if (!value || value.valid === false || value.error) {
                    this.notify('Sila log masuk dahulu atau cuba lagi', 'warning')
                    return
                }

                this.notify('Produk telah dimasukkan ke troli')
                window.dispatchEvent(new CustomEvent('shop-cart-refresh', {
                    detail: { open: true },
                }))
            } catch (error) {
                this.notify('Gagal memasukkan produk ke troli', 'warning')
            }
        },

        buyNow(product) {
            this.openProduct(product)
        },

        async resolveCartProductCode(product = {}) {
            const directCode = this.pickCartCode(product)

            if (directCode) return directCode

            const detailCode = product.code || product.product_code || product.id || ''

            if (!detailCode) return ''

            try {
                const value = await getProductDetail(detailCode, this.currentLanguage)
                return this.extractCartCode(value) || detailCode
            } catch (error) {
                return detailCode
            }
        },

        pickCartCode(product = {}) {
            const candidates = [
                product.cart_code,
                product.cartCode,
                product.mp_code,
                product.product_cart_code,
                product.default_code,
                product.variation_code,
            ]

            for (const code of candidates) {
                if (typeof code === 'string' && code.toUpperCase().startsWith('MP')) return code
            }

            return ''
        },

        extractCartCode(value) {
            if (!value || !value.valid || value.error) return ''

            const data = value.data || {}
            const detail = data.thisDetail || data.shop_detail || data.product || data
            return this.findMPCode(detail)
        },

        findMPCode(source, depth = 0) {
            if (!source || depth > 6) return ''
            if (typeof source === 'string') return source.toUpperCase().startsWith('MP') ? source : ''
            if (Array.isArray(source)) {
                for (const item of source) {
                    const code = this.findMPCode(item, depth + 1)
                    if (code) return code
                }
                return ''
            }
            if (typeof source !== 'object') return ''
            if (source.code && typeof source.code === 'string' && source.code.toUpperCase().startsWith('MP')) return source.code

            for (const value of Object.values(source)) {
                const code = this.findMPCode(value, depth + 1)
                if (code) return code
            }

            return ''
        },

        async syncProductFavoriteStatus() {
            const targetProducts = [
                ...this.recommendedProductList,
                ...this.allProductList,
            ]

            if (!targetProducts.length) return

            try {
                const result = await getFavoriteRecords({ action: '' }, this.currentLanguage)

                if (!result || !result.valid || result.error) return

                const favoriteList = this.extractFavoriteList(result.data)

                const applyStatus = (product) => {
                    const code = product.code || product.product_code || product.id
                    const isFavorite = favoriteList.some((item) => this.matchProductFavoriteCode(item, code))

                    product.favorite = isFavorite
                    product.is_favorite = isFavorite
                    product.liked = isFavorite
                }

                this.recommendedProductList.forEach(applyStatus)
                this.allProductList.forEach(applyStatus)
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

        matchProductFavoriteCode(item = {}, targetCode = '') {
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
            if (!this.requireLogin()) return

            const code = product.code || product.product_code || product.id

            if (!code) {
                this.notify('Maklumat produk belum tersedia', 'warning')
                return
            }

            const oldValue = product.favorite
            product.favorite = !product.favorite

            try {
                const value = await submitProductFavorite({ code }, this.currentLanguage)

                if (!value || value.valid === false || value.error) {
                    product.favorite = oldValue
                    this.notify('Sila log masuk dahulu atau cuba lagi', 'warning')
                    return
                }

                this.notify(product.favorite ? 'Produk telah dikoleksi' : 'Produk dikeluarkan daripada koleksi')
            } catch (error) {
                product.favorite = oldValue
                this.notify('Gagal menyimpan koleksi', 'warning')
            }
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
