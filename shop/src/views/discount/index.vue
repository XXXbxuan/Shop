<template>
    <main class="shop-discount-page">
        <section class="shop-discount-catalog-head">
    <div class="shop-discount-catalog-title">
        <h1>Produk diskaun</h1>
    </div>

    <div class="shop-discount-sort">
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
</section>

        <section v-if="isLoading" class="shop-discount-loading">
            Loading discount products...
        </section>

        <section v-else-if="productList.length" class="shop-discount-grid">
            <article
                v-for="(product, index) in productList"
                :key="product.code || product.id || index"
                class="shop-discount-card"
                @click="goProductDetail(product)"
            >
                <div class="shop-discount-card-number">
                    {{ productRowNumber(index) }}
                </div>

                <div class="shop-discount-card-image">
                    <img :src="product.image" :alt="product.name">

                    <span class="shop-discount-badge">
                        {{ discountLabel(product) }}
                    </span>
                </div>

                <div class="shop-discount-card-body">
                    <p>DISKAUN PRODUCT</p>
                    <h2>{{ product.name }}</h2>
                    <span>
                        Produk ini dipaparkan dalam susunan katalog supaya
                        maklumat produk lebih mudah dibaca.
                    </span>
                </div>

                <div class="shop-discount-card-action">
                    <strong>${{ product.price }}</strong>

                    <div class="shop-discount-action-row">
                        <button
                            type="button"
                            class="shop-discount-buy-now"
                            @click.stop="goProductDetail(product)"
                        >
                            Beli
                        </button>

                        <button
                            type="button"
                            class="shop-discount-icon-button"
                            aria-label="Tambah ke troli"
                            @click.stop="addToCart(product)"
                        >
                            <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
                        </button>

                        <button
                            type="button"
                            class="shop-discount-icon-button"
                            :class="{ active: product.liked }"
                            :aria-label="product.liked ? 'Buang daripada kegemaran' : 'Tambah ke kegemaran'"
                            @click.stop="toggleFavorite(product)"
                        >
                            <i :class="product.liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
                        </button>
                    </div>
                </div>
            </article>
        </section>

        <section v-else class="shop-discount-empty">
            <h2>Tiada rekod</h2>
            <p>Tiada produk diskaun ditemui.</p>
        </section>

        <nav v-if="totalPages > 1" class="shop-discount-pagination">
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
        </nav>
    </main>
</template>

<script>
import {
    getDiscountProducts,
    getFavoriteRecords,
    submitProductFavorite,
    addOrIncreaseCartItem,
    getProductDetail,
} from '@/api/shop.js'

export default {
    name: 'ShopDiscount',

    data() {
        return {
            activeFilter: 'comprehensive',
            activeSortDirection: 'low',
            filterList: [
                { label: 'Komprehensif', key: 'comprehensive', sorting: '' },
                { label: 'Jumlah jualan', key: 'sales', sortingLow: 'sales-low', sortingHigh: 'sales-high', sortable: true },
                { label: 'Harga', key: 'price', sortingLow: 'price-low', sortingHigh: 'price-high', sortable: true },
                { label: 'Baru', key: 'new', sortingLow: 'arrival-low', sortingHigh: 'arrival-high', sortable: true },
            ],
            productList: [],
            currentPage: 1,
            pageSize: 12,
            totalItems: 0,
            totalPages: 1,
            isLoading: false,
            requestToken: 0,
        }
    },

    computed: {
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
        this.loadProductPage(1)
    },

    methods: {
        getPayload(page = 1) {
            const targetPage = Math.max(1, Number(page) || 1)
            const shouldLoadMore = targetPage > 1 || Boolean(this.selectedSorting)

            return {
                loadMore: shouldLoadMore,
                lastID: shouldLoadMore ? String(targetPage === 1 ? 2 : targetPage) : '',
                totalPage: shouldLoadMore ? (this.totalItems || 560) : '1',
                limitPage: this.pageSize,
                pagination: String(targetPage),
                sorting: this.selectedSorting,
                type: 'discount',
            }
        },

        async loadProductPage(page = 1) {
            const token = Date.now()
            this.requestToken = token
            this.isLoading = true

            const targetPage = Math.max(1, Number(page) || 1)

            try {
                const result = await getDiscountProducts(this.getPayload(targetPage), this.$i18n.locale || 'ms')
                const data = result && result.data ? result.data : {}

                if (this.requestToken !== token) return

                if (!result || !result.valid) {
                    this.productList = []
                    this.resetPaginationMeta()
                    return
                }

                this.syncPagination(data, targetPage)
                this.productList = this.extractProductList(data)
                    .slice(0, this.pageSize)
                    .map((item) => this.normalizeProduct(item))
                await this.syncFavoriteStatus()
                this.currentPage = targetPage
            } catch (error) {
                console.error('Load discount products failed:', error)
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
            this.totalPages = pages || (total ? Math.max(1, Math.ceil(total / this.pageSize)) : 1)
            this.currentPage = Math.min(Math.max(1, current), this.totalPages)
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

        normalizeProduct(item) {
            return {
                ...item,
                id: item.id || item.code || item.product_code,
                code: item.code || item.product_code || item.id || '',
                name: item.name || item.product_name || item.title || 'Produk',
                price: item.selling_price || item.price || item.sale_price || item.product_price || '0.00',
                image: this.getFullImageUrl(item.cover_image || item.img_url || item.image_url || item.product_img_url || ''),
                liked: Boolean(item.is_favorite),
                discount_rate: item.discount_rate || item.discount || item.discountRate || 0,
            }
        },

        async syncFavoriteStatus() {
            if (!this.productList.length) return

            try {
                const result = await getFavoriteRecords({ action: '' }, this.$i18n.locale || 'ms')

                if (!result || !result.valid || result.error) return

                const favoriteList = this.extractFavoriteList(result.data)

                this.productList = this.productList.map((product) => ({
                    ...product,
                    liked: favoriteList.some((item) => this.matchFavoriteCode(item, product.code || product.product_code || product.id)),
                    is_favorite: favoriteList.some((item) => this.matchFavoriteCode(item, product.code || product.product_code || product.id)),
                }))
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

            const oldValue = product.liked
            product.liked = !oldValue
            product.is_favorite = product.liked

            try {
                const result = await submitProductFavorite({ code }, this.$i18n.locale || 'ms')

                if (!result || result.valid === false || result.error) {
                    product.liked = oldValue
                    product.is_favorite = oldValue
                    this.$message({
                        message: 'Sila log masuk dahulu atau cuba lagi',
                        type: 'warning',
                        duration: 1200,
                    })
                    return
                }

                this.$message({
                    message: product.liked ? 'Produk telah dikoleksi' : 'Produk dikeluarkan daripada koleksi',
                    type: 'success',
                    duration: 1200,
                })
            } catch (error) {
                product.liked = oldValue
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

        discountLabel(product) {
            const rate = Number(product.discount_rate)

            if (rate > 0) return `${rate}% OFF`

            return '0% OFF'
        },

        changeFilter(filterKey) {
            const selected = this.filterList.find((item) => item.key === filterKey)

            if (this.activeFilter === filterKey && selected && selected.sortable) {
                this.activeSortDirection = this.activeSortDirection === 'low' ? 'high' : 'low'
            } else {
                this.activeFilter = filterKey
                this.activeSortDirection = 'low'
            }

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

        resetPaginationMeta() {
            this.currentPage = 1
            this.totalItems = 0
            this.totalPages = 1
        },

        productRowNumber(index) {
            const start = (this.currentPage - 1) * this.pageSize

            return String(start + index + 1).padStart(2, '0')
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
