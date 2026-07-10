<template>
    <main class="shop-commodity-page" :class="{ 'shop-commodity-page-discount': isDiscountPage }">
        <button
            v-if="isSearchPage"
            type="button"
            class="shop-commodity-search-back"
            @click="$router.back()"
        >
            <i class="fa-solid fa-chevron-left"></i>
        </button>

        <div class="shop-commodity-container">
            <div class="shop-commodity-layout">
                <aside class="shop-commodity-sidebar">
                    <div class="shop-commodity-sidebar-panel">
                        <h2>Klasifikasi</h2>

                        <div
                            v-for="category in categoryList"
                            :key="category.code || category.title"
                            class="shop-commodity-sidebar-group"
                        >
                            <button
                                type="button"
                                class="shop-commodity-sidebar-link"
                                :class="{ active: activeCategoryCode === category.code && !activeSubCategoryCode }"
                                @click="changeCategory(category)"
                            >
                                <span>{{ category.title }}</span>
                                <i
                                    v-if="category.children && category.children.length"
                                    :class="activeParentCode === category.code ? 'fa-light fa-angle-up' : 'fa-light fa-angle-down'"
                                    aria-hidden="true"
                                ></i>
                            </button>

                            <div
                                v-if="category.children && category.children.length && activeParentCode === category.code"
                                class="shop-commodity-sub-list"
                            >
                                <button
                                    v-for="child in category.children"
                                    :key="child.code || child.title"
                                    type="button"
                                    :class="{ active: activeSubCategoryCode === child.code }"
                                    @click="changeSubCategory(category, child)"
                                >
                                    {{ child.title }}
                                </button>
                            </div>
                        </div>
                    </div>
                </aside>

                <section class="shop-commodity-main">
                    <div class="shop-commodity-mobile-toolbar">
                        <div class="shop-commodity-mode-tabs">
                            <button
                                v-for="mode in catalogModeList"
                                :key="mode.key"
                                type="button"
                                :class="{ active: catalogMode === mode.key }"
                                @click="changeCatalogMode(mode.key)"
                            >
                                {{ mode.label }}
                            </button>
                        </div>
                    </div>

                    <div class="shop-commodity-mobile-category" :class="{ open: mobileCategoryOpen }">
                        <div class="shop-commodity-mobile-category-title">
                            <strong>Klasifikasi</strong>
                            <button type="button" @click="mobileCategoryOpen = false">
                                <i class="fa-light fa-xmark"></i>
                            </button>
                        </div>

                        <div
                            v-for="category in categoryList"
                            :key="`mobile-${category.code || category.title}`"
                            class="shop-commodity-mobile-category-group"
                        >
                            <button
                                type="button"
                                class="shop-commodity-mobile-category-link"
                                :class="{ active: activeCategoryCode === category.code && !activeSubCategoryCode }"
                                @click="openMobileCategoryGroup(category)"
                            >
                                <span>{{ category.title }}</span>
                                <i
                                    v-if="category.children && category.children.length"
                                    :class="mobileOpenParentCode === category.code ? 'fa-light fa-angle-up' : 'fa-light fa-angle-down'"
                                    aria-hidden="true"
                                ></i>
                            </button>

                            <div
                                v-if="category.children && category.children.length && mobileOpenParentCode === category.code"
                                class="shop-commodity-mobile-sub-list"
                            >
                                <button
                                    v-for="child in category.children"
                                    :key="`mobile-child-${child.code || child.title}`"
                                    type="button"
                                    class="shop-commodity-mobile-sub-link"
                                    :class="{ active: activeSubCategoryCode === child.code }"
                                    @click="changeSubCategoryFromMobile(category, child)"
                                >
                                    {{ child.title }}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="shop-commodity-catalog-head">
                        <div class="shop-commodity-catalog-title">
                            <h1>{{ pageTitle }}</h1>
                        </div>

                        <div class="shop-commodity-sort">
                            <button
                                v-for="filter in filterList"
                                :key="filter.key"
                                type="button"
                                :class="{ active: activeFilter === filter.key }"
                                @click="changeFilter(filter.key)"
                            >
                                <span>{{ filter.label }}</span>
                                <i
                                    v-if="filter.sortable"
                                    :class="sortIconClass(filter.key)"
                                    aria-hidden="true"
                                ></i>
                            </button>
                        </div>
                    </div>

                    <div v-if="isLoading" class="shop-commodity-loading">
                        Loading products...
                    </div>

                    <div v-else-if="displayProducts.length" class="shop-commodity-catalog-board">
                        <article
                            v-for="(product, index) in displayProducts"
                            :key="product.code || product.id || index"
                            class="shop-commodity-row"
                            @click="goProductDetail(product)"
                        >
                            <div class="shop-commodity-row-rail">
                                <strong>{{ productRowNumber(index) }}</strong>
                            </div>

                            <div class="shop-commodity-row-image">
                                <img :src="product.image" :alt="product.name">
                                <span v-if="isDiscountPage" class="shop-commodity-discount-badge">
                                    {{ discountLabel(product) }}
                                </span>
                            </div>

                            <div class="shop-commodity-row-content">
                                <p>{{ productBadgeLabel(product) }}</p>
                                <h3>{{ product.name }}</h3>

                                <span>
                                    Produk ini dipaparkan dalam susunan katalog supaya maklumat
                                    produk lebih mudah dibaca, dibandingkan dan dilihat.
                                </span>
                            </div>

                            <div class="shop-commodity-row-price">
                                <strong>${{ product.price }}</strong>

                                <div class="shop-commodity-row-actions">
                                    <button
                                        type="button"
                                        class="shop-commodity-buy-now"
                                        aria-label="Beli sekarang"
                                        @click.stop="goProductDetail(product)"
                                    >
                                        Beli
                                    </button>

                                    <button
                                        type="button"
                                        class="shop-commodity-icon-button"
                                        aria-label="Tambah ke troli"
                                        @click.stop="addToCart(product)"
                                    >
                                        <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
                                    </button>

                                    <button
                                        type="button"
                                        class="shop-commodity-icon-button"
                                        :class="{ active: product.liked }"
                                        :aria-label="product.liked ? 'Buang daripada kegemaran' : 'Tambah ke kegemaran'"
                                        @click.stop="toggleFavorite(product)"
                                    >
                                        <i :class="product.liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
                                    </button>
                                </div>
                            </div>
                        </article>
                    </div>

                    <div v-else class="shop-commodity-empty">
                        <h3>Tiada rekod</h3>
                        <p>Tiada produk ditemui.</p>
                    </div>

                    <div v-if="totalPages > 1" class="shop-commodity-pagination">
                        <button
                            type="button"
                            :disabled="currentPage <= 1 || isLoading"
                            @click="changePage(currentPage - 1)"
                        >
                            ‹
                        </button>

                        <button
                            v-for="(page, index) in paginationItems"
                            :key="`${page}-${index}`"
                            type="button"
                            :class="{ active: currentPage === page, dots: page === '...' }"
                            :disabled="page === '...' || isLoading"
                            @click="page !== '...' && changePage(page)"
                        >
                            {{ page }}
                        </button>

                        <button
                            type="button"
                            :disabled="currentPage >= totalPages || isLoading"
                            @click="changePage(currentPage + 1)"
                        >
                            ›
                        </button>
                    </div>
                </section>
            </div>
        </div>
    </main>
</template>

<script>
import {
    getShopCenter,
    getCommodityTable,
    getDiscountProducts,
    getFavoriteRecords,
    submitProductFavorite,
    addOrIncreaseCartItem,
    getProductDetail,
} from '@/api/shop.js'

export default {
    name: 'ShopCommodity',

    data() {
        return {
            activeCategoryTitle: 'Semua produk',
            activeCategoryCode: '',
            activeParentCode: '',
            activeSubCategoryTitle: '',
            activeSubCategoryCode: '',
            mobileCategoryOpen: false,
            mobileOpenParentCode: '',

            activeFilter: 'comprehensive',
            activeSortDirection: 'low',

            catalogModeList: [
                { label: 'Semua produk', key: 'all' },
                { label: 'Diskaun acara', key: 'discount' },
            ],

            filterList: [
                { label: 'Komprehensif', key: 'comprehensive', sorting: '' },
                { label: 'Jumlah jualan', key: 'sales', sortingLow: 'sales-low', sortingHigh: 'sales-high', sortable: true },
                { label: 'Harga', key: 'price', sortingLow: 'price-low', sortingHigh: 'price-high', sortable: true },
                { label: 'Baru', key: 'new', sortingLow: 'arrival-low', sortingHigh: 'arrival-high', sortable: true },
            ],

            categoryList: [
                { title: 'Semua produk', code: '', children: [] },
            ],

            productList: [],

            currentPage: 1,
            pageSize: 12,
            totalItems: 0,
            totalPages: 1,
            lastID: 2,
            isLoading: false,
            requestToken: 0,
        }
    },

    computed: {
        isDiscountPage() {
            return this.$route.path === '/shop/discount' || this.$route.query.filter === 'discount'
        },

        isSearchPage() {
            return this.$route.path === '/product_search' || Boolean(this.selectedKeyword)
        },

        catalogMode() {
            return this.isDiscountPage ? 'discount' : 'all'
        },

        pageTitle() {
            if (this.isDiscountPage) return 'Produk diskaun'
            if (this.activeSubCategoryTitle) return this.activeSubCategoryTitle

            return this.activeCategoryTitle
        },

        displayProducts() {
            return this.productList
        },

        selectedCategoryCode() {
            return this.activeSubCategoryCode || this.activeCategoryCode || ''
        },

        selectedKeyword() {
            return this.$route.query.keyword || ''
        },

        selectedSorting() {
            const selected = this.filterList.find((item) => item.key === this.activeFilter)

            if (!selected) return ''
            if (!selected.sortable) return selected.sorting || ''

            return this.activeSortDirection === 'high'
                ? selected.sortingHigh
                : selected.sortingLow
        },

        paginationItems() {
            const total = Number(this.totalPages) || 1
            const current = Number(this.currentPage) || 1

            if (total <= 7) {
                return Array.from({ length: total }, (_, index) => index + 1)
            }

            const pages = [1]
            const start = Math.max(2, current - 1)
            const end = Math.min(total - 1, current + 1)

            if (start > 2) pages.push('...')

            for (let page = start; page <= end; page += 1) {
                pages.push(page)
            }

            if (end < total - 1) pages.push('...')

            pages.push(total)

            return pages
        },
    },

    created() {
        this.initial()
    },

    mounted() {
        window.addEventListener('shop-mobile-category-toggle', this.toggleMobileCategoryFromHeader)
    },

    beforeUnmount() {
        window.removeEventListener('shop-mobile-category-toggle', this.toggleMobileCategoryFromHeader)
    },

    watch: {
        '$route.path'() {
            this.activeCategoryTitle = 'Semua produk'
            this.activeCategoryCode = ''
            this.activeParentCode = ''
            this.activeSubCategoryTitle = ''
            this.activeSubCategoryCode = ''
            this.activeFilter = 'comprehensive'
            this.activeSortDirection = 'low'
            this.mobileCategoryOpen = false
            this.mobileOpenParentCode = ''
            this.resetList()
            this.loadProductPage(1)
        },

        '$route.query'() {
            this.applyRouteSelection()
            this.resetList()
            this.loadProductPage(1)
        },
    },

    methods: {
        async initial() {
            await this.loadCategoryList()
            this.applyRouteSelection()
            await this.loadProductPage(1)
        },

        async loadCategoryList() {
            try {
                const result = await getShopCenter(this.$i18n.locale || 'ms')
                const data = result && result.data ? result.data : {}

                if (result && result.valid && Array.isArray(data.categoryList)) {
                    this.categoryList = [
                        { title: 'Semua produk', code: '', children: [] },
                        ...data.categoryList.map((item) => this.normalizeCategory(item)),
                    ]
                }
            } catch (error) {
                console.error('Load category failed:', error)
            }
        },

        getAjaxPayload(page = 1) {
            const hasSorting = Boolean(this.selectedSorting)
            const hasCategory = Boolean(this.selectedCategoryCode)
            const shouldLoadMore = page > 1 || hasSorting

            return {
                loadMore: shouldLoadMore,
                lastID: shouldLoadMore ? String(page === 1 ? 2 : page) : '',
                totalPage: shouldLoadMore ? (this.totalItems || 560) : (hasCategory ? 0 : '1'),
                limitPage: this.pageSize,
                pagination: String(page),
                sorting: this.selectedSorting,
                code: '',
                category_code: this.selectedKeyword ? '' : this.selectedCategoryCode,
                keyword: this.selectedKeyword,
            }
        },

        getLoadMorePayload(page = 1, tableData = {}) {
            const hasSorting = Boolean(this.selectedSorting)
            const shouldLoadMore = page > 1 || hasSorting

            const total = Number(
                tableData.recordsTotal
                || tableData.recordsFiltered
                || tableData.total_number
                || this.totalItems
                || 560
            )

            return {
                /*
                    原版規則：
                    - page 1 + 無排序：loadMore false
                    - page 2 或排序：loadMore true
                    之前固定 true，會導致一進頁面像從最後頁 / 錯頁開始。
                */
                loadMore: shouldLoadMore,
                lastID: page === 1 ? '2' : String(page),
                totalPage: total,
                limitPage: this.pageSize,
                pagination: String(page),
                sorting: this.selectedSorting,
                code: '',
                category_code: this.selectedKeyword ? '' : this.selectedCategoryCode,
                keyword: this.selectedKeyword,
            }
        },

        async loadProductPage(page = 1) {
            const token = Date.now()
            this.requestToken = token
            this.isLoading = true

            const targetPage = Math.max(1, Number(page) || 1)

            try {
                const tableResult = this.isDiscountPage
                    ? await getDiscountProducts(this.getAjaxPayload(targetPage), this.$i18n.locale || 'ms')
                    : await getCommodityTable(this.getAjaxPayload(targetPage), this.$i18n.locale || 'ms')

                if (this.requestToken !== token) return

                const tableData = tableResult && tableResult.data ? tableResult.data : {}

                if (!tableResult || !tableResult.valid) {
                    this.productList = []
                    this.resetPaginationMeta()
                    return
                }

                this.syncPagination(tableData, targetPage)
                this.currentPage = targetPage

                const list = this.extractProductList(tableData)

                this.productList = this.normalizeProductOrder(list, targetPage)
                    .slice(0, this.pageSize)
                    .map((item, index) => this.normalizeProduct(item, index))
                await this.syncFavoriteStatus()
                this.currentPage = targetPage
            } catch (error) {
                console.error('Load products failed:', error)
                this.productList = []
            } finally {
                if (this.requestToken === token) {
                    this.isLoading = false
                }
            }
        },

        syncPagination(data, fallbackPage = 1) {
            const total = Number(data.recordsFiltered || data.recordsTotal || data.total_number || this.totalItems || 0)
            const pages = Number(data.pagination || 0)
            const current = Number(data.current_pagination || fallbackPage || 1)
            const limit = Number(data.limit || data.limitPage || this.pageSize || 12)

            this.pageSize = limit || 12
            this.totalItems = total || 0

            if (pages) {
                this.totalPages = pages
            } else if (total) {
                this.totalPages = Math.max(1, Math.ceil(total / this.pageSize))
            } else {
                this.totalPages = 1
            }

            this.currentPage = Math.min(Math.max(1, current), this.totalPages)
            this.lastID = data.lastID || this.lastID || String(this.currentPage + 1)
        },

        resetPaginationMeta() {
            this.currentPage = 1
            this.totalItems = 0
            this.totalPages = 1
            this.lastID = 2
        },

        extractProductList(data) {
            if (!data) return []
            if (Array.isArray(data)) return data
            if (Array.isArray(data.data)) return data.data
            if (Array.isArray(data.list)) return data.list
            if (Array.isArray(data.rows)) return data.rows
            if (Array.isArray(data.productList)) return data.productList
            if (Array.isArray(data.records)) return data.records
            if (Array.isArray(data.dataList)) return data.dataList

            return []
        },

        normalizeProductOrder(list, page) {
            if (this.activeFilter !== 'comprehensive') return list
            if (Number(page) !== 1) return list
            if (this.selectedCategoryCode) return list

            const preferredOrder = [
                'wine of spain marcaux merlot',
                'roceni reserva merlot red wine',
                'all kind of chinese tea',
                'red wine merlot 750ml',
                'jasmine tea 9601',
                'sprite soft drink',
                'taiwan gaba tea',
                'chinese tea series',
                'halal malaysia glinter',
                'hot selling',
                'okokmou',
                'horse 2026',
            ]

            return [...list].sort((a, b) => {
                const first = this.productPreferredIndex(a, preferredOrder)
                const second = this.productPreferredIndex(b, preferredOrder)

                if (first !== second) return first - second

                return 0
            })
        },

        productPreferredIndex(product, preferredOrder) {
            const name = `${product.name || product.product_name || product.title || ''}`.toLowerCase()
            const index = preferredOrder.findIndex((keyword) => name.includes(keyword))

            return index === -1 ? preferredOrder.length + 1 : index
        },

        normalizeCategory(item) {
            const children = this.extractCategoryChildren(item)

            return {
                title: item.name || item.category_name || item.title || 'Kategori',
                code: item.code || item.id || item.category_code || '',
                image: this.getFullImageUrl(item.img_url || item.image || ''),
                children: children.map((sub) => this.normalizeSubCategory(sub)),
            }
        },

        normalizeSubCategory(sub = {}) {
            return {
                title: sub.name || sub.category_name || sub.title || sub.label || 'Kategori',
                code: sub.code || sub.id || sub.category_code || sub.value || '',
            }
        },

        extractCategoryChildren(item = {}) {
            const candidateKeys = [
                'sub_category',
                'subCategory',
                'sub_category_list',
                'subCategoryList',
                'children',
                'child',
                'childList',
                'category_children',
                'categoryChildren',
                'childrenList',
                'list',
            ]

            for (const key of candidateKeys) {
                const value = item[key]
                const list = this.parseCategoryArray(value)

                if (list.length) return list
            }

            return []
        },

        parseCategoryArray(value) {
            if (Array.isArray(value)) return value

            if (typeof value === 'string') {
                const text = value.trim()

                if (!text) return []

                try {
                    const parsed = JSON.parse(text)
                    return Array.isArray(parsed) ? parsed : []
                } catch (error) {
                    return []
                }
            }

            return []
        },

        demoProductBadge(index = 0) {
            /*
                Demo-only fallback badge:
                Backend logic is still kept inside productBadgeLabel().
                When backend later returns discount_rate / is_hot / total_sales,
                the backend value will be used first.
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

        normalizeProduct(item, index = 0) {
            const demoBadge = this.demoProductBadge(index)

            return {
                ...item,
                id: item.id || item.code || item.product_code,
                code: item.code || item.product_code || item.id || '',
                name: item.name || item.product_name || item.title || 'Produk',
                price: item.selling_price || item.price || item.sale_price || item.product_price || '0.00',
                image: this.getFullImageUrl(item.cover_image || item.img_url || item.image_url || item.product_img_url || ''),
                liked: Boolean(item.is_favorite || item.favorite || item.liked),
                favorite: Boolean(item.is_favorite || item.favorite || item.liked),
                is_favorite: Boolean(item.is_favorite || item.favorite || item.liked),
                total_sales: item.total_sales || 0,
                created_at: item.created_at || '',
                discount_rate: item.discount_rate || 0,
                is_hot: item.is_hot || item.hot || 0,
                demo_badge_type: demoBadge.type,
                demo_discount_rate: demoBadge.discountRate,
                demo_total_sales: demoBadge.totalSales,
            }
        },

        changeCategory(category) {
            this.activeCategoryTitle = category.title
            this.activeCategoryCode = category.code
            this.activeParentCode = category.code
            this.activeSubCategoryTitle = ''
            this.activeSubCategoryCode = ''
            this.mobileOpenParentCode = category.code

            this.resetList()
            this.loadProductPage(1)
        },

        changeSubCategory(category, child) {
            this.activeCategoryTitle = category.title
            this.activeCategoryCode = category.code
            this.activeParentCode = category.code
            this.activeSubCategoryTitle = child.title
            this.activeSubCategoryCode = child.code
            this.mobileOpenParentCode = category.code

            this.resetList()
            this.loadProductPage(1)
        },

        applyRouteSelection() {
            const categoryCode = this.$route.query.category || ''
            const subCode = this.$route.query.sub || ''

            if (!categoryCode && !subCode) {
                this.activeCategoryTitle = this.selectedKeyword
                    ? `Carian: ${this.selectedKeyword}`
                    : 'Semua produk'
                this.activeCategoryCode = ''
                this.activeParentCode = ''
                this.activeSubCategoryTitle = ''
                this.activeSubCategoryCode = ''
                this.mobileOpenParentCode = ''
                return
            }

            const parent = this.categoryList.find((item) => String(item.code) === String(categoryCode))

            if (!parent) {
                this.activeCategoryTitle = this.selectedKeyword
                    ? `Carian: ${this.selectedKeyword}`
                    : 'Semua produk'
                this.activeCategoryCode = categoryCode
                this.activeParentCode = categoryCode
                this.activeSubCategoryTitle = ''
                this.activeSubCategoryCode = subCode
                this.mobileOpenParentCode = categoryCode
                return
            }

            const child = (parent.children || []).find((item) => String(item.code) === String(subCode))

            this.activeCategoryTitle = parent.title
            this.activeCategoryCode = parent.code
            this.activeParentCode = parent.code
            this.activeSubCategoryTitle = child ? child.title : ''
            this.activeSubCategoryCode = child ? child.code : ''
            this.mobileOpenParentCode = parent.code
        },

        toggleMobileCategoryFromHeader() {
            this.mobileCategoryOpen = !this.mobileCategoryOpen

            if (this.mobileCategoryOpen && this.activeParentCode) {
                this.mobileOpenParentCode = this.activeParentCode
            }
        },

        openMobileCategoryGroup(category) {
            const hasChildren = Array.isArray(category.children) && category.children.length

            if (!hasChildren) {
                this.changeCategoryFromMobile(category)
                return
            }

            this.mobileOpenParentCode = this.mobileOpenParentCode === category.code ? '' : category.code
        },

        changeCategoryFromMobile(category) {
            this.mobileCategoryOpen = false
            this.mobileOpenParentCode = category.code
            this.changeCategory(category)
        },

        changeSubCategoryFromMobile(category, child) {
            this.mobileCategoryOpen = false
            this.mobileOpenParentCode = category.code
            this.changeSubCategory(category, child)
        },

        changeCatalogMode(mode) {
            if (mode === this.catalogMode) return

            const query = { ...this.$route.query }
            delete query.keyword

            if (mode === 'discount') {
                query.filter = 'discount'
            } else {
                delete query.filter
            }

            this.mobileCategoryOpen = false
            this.$router.push({
                path: '/shop/commodity',
                query,
            })
        },

        focusSearch() {
            window.dispatchEvent(new CustomEvent('shop-mobile-search-open'))

            const searchInput = document.querySelector('.shop-header-search input, input[type="search"], input[placeholder*="Cari"]')

            if (searchInput && typeof searchInput.focus === 'function') {
                searchInput.focus()
                searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }
        },

        changeFilter(filterKey) {
            const selected = this.filterList.find((item) => item.key === filterKey)

            if (this.activeFilter === filterKey && selected && selected.sortable) {
                this.activeSortDirection = this.activeSortDirection === 'low' ? 'high' : 'low'
            } else {
                this.activeFilter = filterKey
                // Sales should show top-selling products first on the first tap.
                // API logic is preserved: selectedSorting will become sales-high.
                this.activeSortDirection = filterKey === 'sales' ? 'high' : 'low'
            }

            this.currentPage = 1
            this.productList = []

            this.loadProductPage(1)
        },

        sortIconClass(filterKey) {
            if (this.activeFilter !== filterKey) return 'fa-light fa-arrow-down-arrow-up'

            return this.activeSortDirection === 'high'
                ? 'fa-solid fa-arrow-up-wide-short'
                : 'fa-solid fa-arrow-down-short-wide'
        },

        changePage(page) {
            const targetPage = Math.min(Math.max(1, Number(page) || 1), this.totalPages)

            if (targetPage === this.currentPage || this.isLoading) return

            this.loadProductPage(targetPage)
        },

        resetList() {
            this.currentPage = 1
            this.totalItems = 0
            this.totalPages = 1
            this.lastID = 2
            this.productList = []
        },

        productRowNumber(index) {
            return String(index + 1).padStart(2, '0')
        },

        discountLabel(product = {}) {
            const rate = Number(product.discount_rate || product.discount || product.discount_percent || 0)

            if (rate > 0) {
                return `${Math.round(rate)}% OFF`
            }

            const demoRate = Number(product.demo_discount_rate || 0)

            if (product.demo_badge_type === 'discount' && demoRate > 0) {
                return `${Math.round(demoRate)}% OFF`
            }

            return '0% OFF'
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

        async syncFavoriteStatus() {
            if (!this.productList.length) return

            try {
                const result = await getFavoriteRecords({ action: '' }, this.$i18n.locale || 'ms')

                if (!result || !result.valid || result.error) return

                const favoriteList = this.extractFavoriteList(result.data)

                this.productList = this.productList.map((product) => {
                    const code = product.code || product.product_code || product.id
                    const isFavorite = favoriteList.some((item) => this.matchFavoriteCode(item, code))

                    return {
                        ...product,
                        liked: isFavorite,
                        favorite: isFavorite,
                        is_favorite: isFavorite,
                    }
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

        matchFavoriteCode(item = {}, targetCode = '') {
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

        async toggleFavorite(product) {
            if (!this.requireLogin()) return

            const code = product.code || product.product_code || product.id

            if (!code) {
                this.$message({
                    message: 'Maklumat produk belum tersedia',
                    type: 'warning',
                    duration: 1200,
                })
                return
            }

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
                    this.$message({
                        message: 'Sila log masuk dahulu atau cuba lagi',
                        type: 'warning',
                        duration: 1200,
                    })
                    return
                }

                this.$message({
                    message: nextValue ? 'Produk telah dikoleksi' : 'Produk dikeluarkan daripada koleksi',
                    type: 'success',
                    duration: 1200,
                })
            } catch (error) {
                product.liked = oldValue
                product.favorite = oldValue
                product.is_favorite = oldValue
                this.$message({
                    message: 'Gagal menyimpan koleksi',
                    type: 'warning',
                    duration: 1200,
                })
            }
        },

        async addToCart(product) {
            if (!this.requireLogin()) return

            const code = await this.resolveCartProductCode(product)

            if (!code) {
                this.notifyCartMessage('Maklumat produk belum tersedia', 'warning')
                return
            }

            try {
                const value = await addOrIncreaseCartItem({
                    code,
                    quantity: 1,
                }, (this.$i18n && this.$i18n.locale) || 'ms')

                if (!value || value.valid === false || value.error) {
                    this.notifyCartMessage('Sila log masuk dahulu atau cuba lagi', 'warning')
                    return
                }

                this.notifyCartMessage('Produk telah dimasukkan ke troli')
                window.dispatchEvent(new CustomEvent('shop-cart-refresh', {
                    detail: { open: true },
                }))
            } catch (error) {
                this.notifyCartMessage('Gagal memasukkan produk ke troli', 'warning')
            }
        },

        async resolveCartProductCode(product = {}) {
            const directCode = this.pickCartCode(product)

            if (directCode) {
                return directCode
            }

            const detailCode = product.code
                || product.product_code
                || product.id
                || ''

            if (!detailCode) {
                return ''
            }

            try {
                const value = await getProductDetail(detailCode, (this.$i18n && this.$i18n.locale) || 'ms')

                if (!value || value.valid === false || value.error) {
                    return detailCode
                }

                const cartCode = this.extractCartCodeFromDetail(value.data)

                if (cartCode) {
                    product.cart_code = cartCode
                    return cartCode
                }
            } catch (error) {}

            return detailCode
        },

        pickCartCode(product = {}) {
            const variation = product.variation || {}
            const defaultOption = product.default || {}
            const candidates = [
                product.cart_code,
                product.cartCode,
                product.mp_code,
                product.product_cart_code,
                product.variation_code,
                product.default_code,
                product.product_code,
                variation.code,
                defaultOption.code,
                product.code,
                product.id,
            ]

            for (const code of candidates) {
                if (typeof code === 'string' && code.toUpperCase().startsWith('MP')) {
                    return code
                }
            }

            return ''
        },

        extractCartCodeFromDetail(data = {}) {
            const detail = data.thisDetail
                || data.this_detail
                || data.productDetail
                || data.product_detail
                || data.detail
                || data

            const variation = detail.variation || {}
            const defaultOption = detail.default || {}

            const candidates = [
                defaultOption.code,
                variation.code,
                detail.cart_code,
                detail.cartCode,
                detail.mp_code,
                detail.product_cart_code,
                detail.variation_code,
                detail.default_code,
                detail.product_code,
                detail.code,
            ]

            for (const code of candidates) {
                if (typeof code === 'string' && code.toUpperCase().startsWith('MP')) {
                    return code
                }
            }

            return ''
        },

        notifyCartMessage(message, type = 'success') {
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

        goProductDetail(product) {
            const code = product.code || product.product_code || product.id

            if (!code) return

            this.$router.push({
                name: 'ShopProductDetail',
                params: { code },
            })
        },

        getFullImageUrl(url) {
            if (!url || typeof url !== 'string') return ''
            if (url.startsWith('http')) return url
            if (url.startsWith('/')) return `https://gallery.shopdemoai.xyz${url}`

            return `https://gallery.shopdemoai.xyz/${url}`
        },
    },
}
</script>
