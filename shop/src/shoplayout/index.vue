<template>
    <div class="shop-layout" :class="{ 'mobile-menu-open': mobileMenuOpen, 'mobile-side-open': mobileSideOpen }">
        <HeaderBar
            :mobile-menu-open="mobileMenuOpen"
            @toggle-mobile-menu="toggleMobileMenu"
        />
        <button
            v-if="mobileMenuOpen"
            type="button"
            class="shop-mobile-menu-backdrop"
            aria-label="Close menu"
            @click="closeMobileMenu"
        ></button>
        <SubHeaderBar
            :mobile-menu-open="mobileMenuOpen"
            @close-mobile-menu="closeMobileMenu"
        />

        <button
            v-if="mobileSideOpen"
            type="button"
            class="shop-mobile-side-backdrop"
            aria-label="Close menu"
            @click="closeMobileSideMenu"
        ></button>

        <aside
            class="shop-mobile-side-drawer"
            :class="{ open: mobileSideOpen, dragging: mobileSideDragging }"
            :style="mobileSideStyle"
        >
            <button
                type="button"
                class="shop-mobile-side-handle"
                aria-label="Drag menu"
                @click="toggleMobileSideMenu"
                @pointerdown="startMobileSideDrag"
            >
                <i :class="mobileSideOpen ? 'fa-solid fa-chevron-left' : 'fa-solid fa-chevron-right'"></i>
            </button>

            <section class="shop-mobile-side-profile">
                <span class="shop-mobile-side-avatar">
                    <i class="fa-regular fa-user"></i>
                </span>
                <div>
                    <h2>{{ mobileProfileName }}</h2>
                    <p>{{ isLoggedIn ? 'Member account' : 'Guest account' }}</p>
                </div>
            </section>

            <div class="shop-mobile-side-sections">
                <section
                    v-for="section in mobileSideSections"
                    :key="section.title"
                    class="shop-mobile-side-section"
                    :class="{ open: isMobileSideSectionOpen(section.title) }"
                >
                    <button
                        type="button"
                        class="shop-mobile-side-section-toggle"
                        @click="toggleMobileSideSection(section.title)"
                    >
                        <span>{{ section.title }}</span>
                        <i :class="isMobileSideSectionOpen(section.title) ? 'fa-solid fa-chevron-down' : 'fa-solid fa-chevron-right'"></i>
                    </button>

                    <nav
                        v-if="isMobileSideSectionOpen(section.title)"
                        class="shop-mobile-side-list"
                        :aria-label="`${section.title} menu`"
                    >
                        <button
                            v-for="item in section.items"
                            :key="item.label"
                            type="button"
                            :class="{ active: isMobileSideActive(item) || (item.event === 'language' && mobileSideLanguageOpen) }"
                            @click="goMobileSideItem(item)"
                        >
                            <i :class="item.icon"></i>
                            <span>{{ item.label }}</span>
                        </button>
                    </nav>

                    <div
                        v-if="section.title === 'ACCOUNT' && isMobileSideSectionOpen(section.title) && mobileSideLanguageOpen"
                        class="shop-mobile-side-language"
                    >
                        <div>
                            <button
                                v-for="language in languageList"
                                :key="language.value"
                                type="button"
                                :class="{ active: currentLanguage === language.value }"
                                @click="changeMobileLanguage(language.value)"
                            >
                                {{ language.label }}
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </aside>

        <RouterView />

        <FooterBar />

        <div v-if="isLoggedIn && !hideCartWidget" class="shop-cart-widget">
            <button
                type="button"
                class="shop-cart-floating-button"
                aria-label="Open shopping cart"
                @click="openCartDrawer"
            >
                <i class="fa-solid fa-cart-shopping"></i>
                <span v-if="cartCount > 0">{{ cartCount }}</span>
            </button>

            <div
                v-if="cartDrawerOpen"
                class="shop-cart-backdrop"
                @click="closeCartDrawer"
            ></div>

            <aside class="shop-cart-drawer" :class="{ open: cartDrawerOpen }">
                <header class="shop-cart-drawer-head">
                    <div>
                        <p>
                            <i class="fa-solid fa-cart-shopping"></i>
                            My Shopping Cart
                        </p>
                        <span>{{ cartCount }} Thing</span>
                    </div>

                    <button type="button" aria-label="Close cart" @click="closeCartDrawer">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </header>

                <section v-if="cartLoading" class="shop-cart-empty">
                    <div class="shop-cart-empty-icon">
                        <i class="fa-solid fa-spinner fa-spin"></i>
                    </div>
                    <h3>Loading cart...</h3>
                </section>

                <section v-else-if="!cartItems.length" class="shop-cart-empty">
                    <div class="shop-cart-empty-icon">
                        <i class="fa-solid fa-cart-shopping"></i>
                    </div>

                    <h3>No Items In The Shopping Cart</h3>
                    <p>Browse our collection and add something you love</p>

                    <button type="button" @click="goShopping">
                        Go Shopping
                    </button>
                </section>

                <section v-else class="shop-cart-list">
                    <article
                        v-for="item in cartItems"
                        :key="item.id || item.code"
                        class="shop-cart-item"
                    >
                        <div class="shop-cart-item-image">
                            <img v-if="item.image" :src="item.image" :alt="item.name">
                            <i v-else class="fa-regular fa-image"></i>
                        </div>

                        <div class="shop-cart-item-body">
                            <h4 :title="item.name">{{ shortName(item.name) }}</h4>
                            <small v-if="item.specification">{{ item.specification }}</small>
                            <p>${{ priceText(item.price) }}</p>

                            <div class="shop-cart-item-tools">
                                <div class="shop-cart-qty">
                                    <button
                                        type="button"
                                        :disabled="item.updating"
                                        @click="changeCartQuantity(item, item.quantity - 1)"
                                    >
                                        -
                                    </button>

                                    <span>{{ item.quantity }}</span>

                                    <button
                                        type="button"
                                        :disabled="item.updating"
                                        @click="changeCartQuantity(item, item.quantity + 1)"
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    class="shop-cart-delete"
                                    :disabled="item.updating"
                                    @click="removeCartItem(item)"
                                >
                                    <i class="fa-regular fa-trash-can"></i>
                                </button>
                            </div>
                        </div>

                        <strong>${{ priceText(item.subtotal) }}</strong>
                    </article>
                </section>

                <footer class="shop-cart-drawer-foot">
                    <div>
                        <span>Total</span>
                        <strong>${{ priceText(cartTotal) }}</strong>
                    </div>

                    <button
                        type="button"
                        :disabled="!cartItems.length"
                        @click="placeCartOrder"
                    >
                        Place An Order ${{ priceText(cartTotal) }}
                    </button>
                </footer>
            </aside>
        </div>

        <button v-show="showScrollTop" class="shop-scroll-top" type="button" aria-label="Kembali ke atas" @click="scrollTop">
            <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </button>

        <nav class="shop-mobile-bottom-tabs" aria-label="Mobile quick navigation">
            <button
                v-for="item in mobileTabList"
                :key="item.label"
                type="button"
                :class="{ active: isMobileTabActive(item) }"
                @click="goMobileTab(item)"
            >
                <i :class="item.icon"></i>
                <span>{{ item.label }}</span>
                <small v-if="item.key === 'cart' && cartCount > 0">{{ cartCount }}</small>
            </button>
        </nav>

        <div
            v-if="loginRequiredOpen"
            class="shop-login-required-backdrop"
            @click.self="loginRequiredOpen = false"
        >
            <section class="shop-login-required-card">
                <button type="button" aria-label="Close" @click="loginRequiredOpen = false">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <span><i class="fa-regular fa-user"></i></span>
                <h2>Log in account to purchase</h2>
                <button type="button" class="primary" @click="goLogin">
                    Log in
                </button>
            </section>
        </div>
    </div>
</template>

<script>
import HeaderBar from './headerbar/index.vue'
import SubHeaderBar from './subheaderbar/index.vue'
import FooterBar from './footerbar/index.vue'
import { setCurrentShopLanguage } from '@/system/engine/shopLanguage.js'

export default {
    name: 'ShopLayout',

    components: {
        HeaderBar,
        SubHeaderBar,
        FooterBar,
    },

    data() {
        return {
            cartDrawerOpen: false,
            cartLoading: false,
            cartItems: [],
            cartTotalFromApi: null,
            isLoggedIn: false,
            loginRequiredOpen: false,
            mobileMenuOpen: false,
            mobileSideOpen: false,
            mobileSideDragging: false,
            mobileSideDragMoved: false,
            mobileSideDragStartX: 0,
            mobileSideDragX: 0,
            mobileSideExpandedSections: [],
            mobileSideLanguageOpen: false,
            showScrollTop: false,
            languageList: [
                { value: 'cn', label: String.fromCharCode(20013, 25991) },
                { value: 'en', label: 'EN' },
                { value: 'ms', label: 'MY' },
            ],
            mobileTabList: [
                { key: 'home', label: 'Home', icon: 'fa-solid fa-house', path: '/shop' },
                { key: 'commodity', label: 'Komoditi', icon: 'fa-solid fa-store', path: '/shop/commodity' },
                { key: 'cart', label: 'Cart', icon: 'fa-solid fa-bag-shopping', path: '/shop/cart' },
                { key: 'profile', label: 'Profile', icon: 'fa-solid fa-user', path: '/profile' },
            ],
        }
    },

    computed: {
        currentLanguage() {
            if (this.$i18n && this.$i18n.locale) {
                return this.$i18n.locale
            }

            return 'ms'
        },

        mobileProfileName() {
            return this.isLoggedIn ? 'Shop Member' : 'Welcome'
        },

        mobileSideStyle() {
            if (!this.mobileSideDragging) return {}

            const closedOffset = -294
            const openOffset = 0
            const distance = this.mobileSideDragX - this.mobileSideDragStartX
            const base = this.mobileSideOpen ? openOffset : closedOffset
            const next = Math.min(openOffset, Math.max(closedOffset, base + distance))

            return {
                transform: `translateX(${next}px)`,
            }
        },

        mobileSideSections() {
            return [
                {
                    title: 'MAIN',
                    items: [
                        { label: 'Home', icon: 'fa-solid fa-house', path: '/shop' },
                        { label: 'Komoditi', icon: 'fa-solid fa-store', path: '/shop/commodity' },
                        {
                            label: 'Produk diskaun',
                            icon: 'fa-solid fa-tag',
                            path: '/shop/commodity',
                            query: { filter: 'discount' },
                        },
                        { label: 'Cart', icon: 'fa-solid fa-bag-shopping', path: '/shop/cart' },
                    ],
                },
                {
                    title: 'ACCOUNT',
                    items: [
                        { label: 'Profile', icon: 'fa-regular fa-user', path: '/profile', auth: true },
                        { label: 'Language', icon: 'fa-solid fa-language', event: 'language' },
                    ],
                },
                {
                    title: 'HELP',
                    items: [
                        { label: 'Support', icon: 'fa-solid fa-headset', event: 'shop-open-support' },
                        { label: 'Messages', icon: 'fa-regular fa-message', event: 'shop-open-faq' },
                    ],
                },
            ]
        },

        cartCount() {
            return this.cartItems.reduce((sum, item) => {
                return sum + Number(item.quantity || 0)
            }, 0)
        },

        cartTotal() {
            if (this.cartTotalFromApi !== null && this.cartTotalFromApi !== undefined && this.cartTotalFromApi !== '') {
                const total = Number(this.cartTotalFromApi)

                if (!Number.isNaN(total)) {
                    return total
                }
            }

            return this.cartItems.reduce((sum, item) => {
                return sum + Number(item.subtotal || 0)
            }, 0)
        },

        hideCartWidget() {
            return ['ShopCart', 'ShopCartOrder'].includes(this.$route.name)
                || ['/shop/cart', '/shop/cart/order'].includes(this.$route.path)
        },
    },

    watch: {
        '$route.fullPath'() {
            this.mobileMenuOpen = false
            this.mobileSideOpen = false
            this.mobileSideLanguageOpen = false
            this.refreshCartLoginState()
            this.enforceProfileAuth()

            if (this.isLoggedIn) {
                this.loadCart()
            }
        },
    },

    mounted() {
        this.refreshCartLoginState()
        this.enforceProfileAuth()

        if (this.isLoggedIn) {
            this.loadCart()
        }

        window.addEventListener('shop-cart-refresh', this.handleCartRefresh)
        window.addEventListener('shop-cart-open', this.openCartDrawer)
        window.addEventListener('shop-login-required', this.openLoginRequired)
        window.addEventListener('scroll', this.updateScrollTopVisibility, { passive: true })
        this.updateScrollTopVisibility()
    },

    beforeUnmount() {
        this.removeMobileSideDragListeners()
        window.removeEventListener('shop-cart-refresh', this.handleCartRefresh)
        window.removeEventListener('shop-cart-open', this.openCartDrawer)
        window.removeEventListener('shop-login-required', this.openLoginRequired)
        window.removeEventListener('scroll', this.updateScrollTopVisibility)
    },

    methods: {
        updateScrollTopVisibility() {
            const scrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0
            this.showScrollTop = scrollY > 180
        },

        refreshCartLoginState() {
            let token = null

            if (this.$m && typeof this.$m.getItem === 'function') {
                token = this.$m.getItem('authSignToken')
            }

            if (!token && typeof localStorage !== 'undefined') {
                token = localStorage.getItem('template_authSignToken')
            }

            this.isLoggedIn = Boolean(token)

            if (!this.isLoggedIn) {
                this.cartDrawerOpen = false
                this.cartItems = []
                this.cartTotalFromApi = null
            }
        },

        enforceProfileAuth() {
            if (this.$route.path === '/profile' && !this.isLoggedIn) {
                this.$router.replace('/login')
            }
        },

        postCartApi(path, payload = {}) {
            const postData = {
                data: JSON.stringify(payload),
                language: this.currentLanguage,
            }

            if (this.$m && typeof this.$m.postMethod === 'function') {
                return this.$m.postMethod(path, postData)
            }

            return Promise.reject(new Error('postMethod is not available'))
        },

        handleCartRefresh(event) {
            this.refreshCartLoginState()

            if (!this.isLoggedIn) return

            if (event && event.detail && event.detail.open) {
                this.cartDrawerOpen = true
            }

            this.loadCart()
        },

        openCartDrawer() {
            this.refreshCartLoginState()

            if (!this.isLoggedIn) {
                this.showCartMessage('Sila log masuk dahulu', 'warning')
                return
            }

            this.cartDrawerOpen = true
            this.loadCart()
        },

        closeCartDrawer() {
            this.cartDrawerOpen = false
        },

        openLoginRequired() {
            this.loginRequiredOpen = true
        },

        toggleMobileMenu() {
            this.mobileMenuOpen = !this.mobileMenuOpen
        },

        closeMobileMenu() {
            this.mobileMenuOpen = false
        },

        toggleMobileSideMenu() {
            if (this.mobileSideDragMoved) {
                this.mobileSideDragMoved = false
                return
            }

            this.mobileSideOpen = !this.mobileSideOpen
        },

        openMobileSideMenu() {
            this.mobileSideOpen = true
        },

        closeMobileSideMenu() {
            this.mobileSideOpen = false
            this.mobileSideLanguageOpen = false
        },

        isMobileSideSectionOpen(title) {
            return this.mobileSideExpandedSections.includes(title)
        },

        toggleMobileSideSection(title) {
            if (this.isMobileSideSectionOpen(title)) {
                this.mobileSideExpandedSections = this.mobileSideExpandedSections.filter((item) => item !== title)

                if (title === 'ACCOUNT') {
                    this.mobileSideLanguageOpen = false
                }
                return
            }

            this.mobileSideExpandedSections = [...this.mobileSideExpandedSections, title]
        },

        startMobileSideDrag(event) {
            this.mobileSideDragging = true
            this.mobileSideDragMoved = false
            this.mobileSideDragStartX = event.clientX || 0
            this.mobileSideDragX = this.mobileSideDragStartX
            window.addEventListener('pointermove', this.handleMobileSideDrag)
            window.addEventListener('pointerup', this.endMobileSideDrag)
        },

        handleMobileSideDrag(event) {
            if (!this.mobileSideDragging) return

            this.mobileSideDragX = event.clientX || this.mobileSideDragX
            this.mobileSideDragMoved = Math.abs(this.mobileSideDragX - this.mobileSideDragStartX) > 8
        },

        endMobileSideDrag() {
            if (!this.mobileSideDragging) return

            const distance = this.mobileSideDragX - this.mobileSideDragStartX

            if (this.mobileSideOpen) {
                this.mobileSideOpen = distance > -60
            } else {
                this.mobileSideOpen = distance > 48
            }

            this.mobileSideDragging = false
            this.mobileSideDragStartX = 0
            this.mobileSideDragX = 0
            this.removeMobileSideDragListeners()

            window.setTimeout(() => {
                this.mobileSideDragMoved = false
            }, 160)
        },

        removeMobileSideDragListeners() {
            window.removeEventListener('pointermove', this.handleMobileSideDrag)
            window.removeEventListener('pointerup', this.endMobileSideDrag)
        },

        isMobileTabActive(item) {
            if (item.key === 'home') return this.$route.path === '/shop'
            if (item.key === 'profile') return this.$route.path === '/profile'

            return this.$route.path.startsWith(item.path)
        },

        isMobileSideActive(item) {
            if (!item.path) return false

            if (item.query && item.query.filter === 'discount') {
                return this.$route.path === '/shop/commodity' && this.$route.query.filter === 'discount'
            }

            if (item.path === '/shop') return this.$route.path === '/shop'

            if (item.path === '/shop/commodity') {
                return this.$route.path === '/shop/commodity' && this.$route.query.filter !== 'discount'
            }

            return this.$route.path.startsWith(item.path)
        },

        goMobileTab(item) {
            if (item.key === 'profile' && !this.isLoggedIn) {
                this.$router.push('/login')
                return
            }

            this.$router.push(item.path)
        },

        goMobileSideItem(item) {
            if (item.authAction) {
                if (this.isLoggedIn) {
                    this.mobileSideOpen = false
                    this.confirmLogout()
                } else {
                    this.$router.push('/login')
                }
                return
            }

            if (item.auth && !this.isLoggedIn) {
                this.$router.push('/login')
                return
            }

            if (item.event) {
                if (item.event === 'language') {
                    this.mobileSideLanguageOpen = !this.mobileSideLanguageOpen
                    return
                }

                window.dispatchEvent(new CustomEvent(item.event))
                this.mobileSideOpen = false
                return
            }

            if (item.path) {
                if (item.query) {
                    this.$router.push({
                        path: item.path,
                        query: item.query,
                    })
                } else {
                    this.$router.push(item.path)
                }
            }
        },

        changeMobileLanguage(language) {
            const nextLanguage = setCurrentShopLanguage(language)

            if (this.$i18n) {
                this.$i18n.locale = nextLanguage
            }
        },

        confirmLogout() {
            if (typeof localStorage !== 'undefined') {
                [
                    'template_authSignToken',
                    'template_tokenExpire',
                    'template_token',
                    'template_fToken',
                    'authSignToken',
                    'tokenExpire',
                    'token',
                    'fToken',
                ].forEach((key) => localStorage.removeItem(key))
            }

            this.refreshCartLoginState()
            this.$router.push('/shop')
        },

        goLogin() {
            this.loginRequiredOpen = false
            this.$router.push('/login')
        },

        async loadCart() {
            this.cartLoading = true

            try {
                const value = await this.postCartApi('app/shopping/cart', { min: '1' })

                if (!value || value.valid === false || value.error) {
                    this.cartItems = []
                    this.cartTotalFromApi = null
                    return
                }

                const data = value.data || {}
                this.cartItems = this.applyStoredVariationLines(
                    this.extractCartList(data).map((item) => this.normalizeCartItem(item))
                )

                if (this.cartItems.some((item) => item.virtualVariation)) {
                    this.cartTotalFromApi = null
                } else if (data.totalCart && data.totalCart.total_amount !== undefined) {
                    this.cartTotalFromApi = data.totalCart.total_amount
                } else if (data.total_amount !== undefined) {
                    this.cartTotalFromApi = data.total_amount
                } else if (data.total !== undefined) {
                    this.cartTotalFromApi = data.total
                } else {
                    this.cartTotalFromApi = null
                }
            } catch (error) {
                this.cartItems = []
                this.cartTotalFromApi = null
            } finally {
                this.cartLoading = false
            }
        },

        extractCartList(data = {}) {
            const nestedData = data.data || {}
            const candidates = [
                data.dataList,
                data.list,
                data.records,
                data.rows,
                data.cartList,
                data.product,
                data.products,
                data.data,
                nestedData.dataList,
                nestedData.list,
                nestedData.records,
                nestedData.rows,
            ]

            for (const candidate of candidates) {
                if (Array.isArray(candidate)) return candidate
            }

            return this.findCartArray(data)
        },

        findCartArray(source, depth = 0) {
            if (!source || depth > 5) return []

            if (Array.isArray(source)) return source

            if (typeof source !== 'object') return []

            for (const value of Object.values(source)) {
                const list = this.findCartArray(value, depth + 1)

                if (list.length) return list
            }

            return []
        },

        normalizeCartItem(item = {}) {
            const product = item.product || {}
            const storedMeta = this.getStoredCartVariationMeta(item)
            const price = Number(storedMeta.price || item.price || item.selling_price || item.sale_price || item.product_price || 0)
            const quantity = Math.max(1, Number(item.quantity || item.qty || 1))
            const subtotal = Number(item.total || item.subtotal || item.amount || (price * quantity))

            return {
                ...item,
                id: item.id || item.cart_id || item.record_id || '',
                code: item.code || item.product_code || product.code || '',
                name: item.name || item.product_name || item.title || product.name || 'Produk',
                image: storedMeta.image || this.findCartImage(item),
                price,
                quantity,
                subtotal,
                specification: this.getCartSpecification(item, storedMeta),
                updating: false,
            }
        },

        getCartSpecification(item = {}, storedMeta = {}) {
            return storedMeta.specification
                || item.specification
                || item.spec
                || item.option_name
                || item.product_option
                || [
                    item.product_option1_name,
                    item.product_option2_name,
                    item.option1_name,
                    item.option2_name,
                ].filter(Boolean).join(' / ')
                || ''
        },

        getStoredCartVariationMeta(item = {}) {
            if (typeof localStorage === 'undefined') return {}

            try {
                const records = JSON.parse(localStorage.getItem('shop_cart_variation_meta') || '{}')
                const code = item.code || item.product_code || item.cart_code || ''
                const option1 = item.product_option1_code || item.product_option1_name || item.option1_code || item.option1_name || ''
                const option2 = item.product_option2_code || item.product_option2_name || item.option2_code || item.option2_name || ''

                return records[[code, option1, option2].filter(Boolean).join('|')] || {}
            } catch (error) {
                return {}
            }
        },

        applyStoredVariationLines(items = []) {
            const lines = Object.values(this.getStoredVariationLines())

            if (!lines.length) return items

            const result = []

            items.forEach((item) => {
                const matchedLines = lines.filter((line) => this.cartVariationLineMatches(line, item))

                if (!matchedLines.length) {
                    result.push(item)
                    return
                }

                matchedLines.forEach((line) => {
                    result.push(this.normalizeVariationLineItem(item, line))
                })
            })

            return result
        },

        normalizeVariationLineItem(item = {}, line = {}) {
            const quantity = Math.max(1, Number(line.quantity || 1))
            const price = Number(line.price || item.price || 0)

            return {
                ...item,
                id: `${item.id || item.code}-${line.key}`,
                originalId: item.id,
                variationLineKey: line.key,
                virtualVariation: true,
                image: line.image || item.image,
                price,
                quantity,
                subtotal: Number(line.subtotal || (price * quantity)),
                specification: line.specification || item.specification,
                product_option1_code: line.option1Code || item.product_option1_code || '',
                product_option1_name: line.option1 || item.product_option1_name || '',
                product_option2_code: line.option2Code || item.product_option2_code || '',
                product_option2_name: line.option2 || item.product_option2_name || '',
                updating: false,
            }
        },

        cartVariationLineMatches(line = {}, item = {}) {
            const itemCodes = [
                item.code,
                item.product_code,
                item.cart_code,
                item.original_code,
            ].filter(Boolean).map(String)

            return itemCodes.includes(String(line.code || ''))
                || itemCodes.includes(String(line.productCode || ''))
        },

        findCartImage(item = {}) {
            const product = item.product || {}
            const image = item.img_url
                || item.image
                || item.image_url
                || item.cover_image
                || item.product_img_url
                || product.img_url
                || product.cover_image
                || ''

            return this.getFullImageUrl(image)
        },

        getFullImageUrl(url) {
            if (!url || typeof url !== 'string') return ''

            if (url.startsWith('http')) {
                return url
            }

            if (url.startsWith('/')) {
                return `https://gallery.shopdemoai.xyz${url}`
            }

            return `https://gallery.shopdemoai.xyz/${url}`
        },

        shortName(name = '') {
            return name.length > 34 ? `${name.slice(0, 34)}...` : name
        },

        priceText(value) {
            const number = Number(value || 0)

            if (Number.isNaN(number)) return '0.00'

            return number.toFixed(2)
        },

        async changeCartQuantity(item, quantity) {
            const nextQuantity = Number(quantity)

            if (!item.id || item.updating) return

            if (item.virtualVariation) {
                if (nextQuantity <= 0) {
                    this.deleteStoredVariationLine(item)
                } else {
                    this.updateStoredVariationLine(item, nextQuantity)
                }

                await this.loadCart()
                return
            }

            if (nextQuantity <= 0) {
                await this.removeCartItem(item)
                return
            }

            const oldQuantity = item.quantity
            item.quantity = nextQuantity
            item.subtotal = Number(item.price || 0) * nextQuantity
            item.updating = true

            try {
                const value = await this.postCartApi('app/shopping/cart/DBedit', {
                    id: item.id,
                    quantity: nextQuantity,
                })

                if (!value || value.valid === false || value.error) {
                    item.quantity = oldQuantity
                    item.subtotal = Number(item.price || 0) * oldQuantity
                    return
                }

                this.syncCartTotal(value)
                await this.loadCart()
            } catch (error) {
                item.quantity = oldQuantity
                item.subtotal = Number(item.price || 0) * oldQuantity
            } finally {
                item.updating = false
            }
        },

        async removeCartItem(item) {
            if (!item.id || item.updating) return

            if (item.virtualVariation) {
                this.deleteStoredVariationLine(item)
                await this.loadCart()
                return
            }

            item.updating = true

            try {
                const value = await this.postCartApi('app/shopping/cart/DBdelete', {
                    id: item.id,
                    quantity: item.quantity,
                })

                if (!value || value.valid === false || value.error) {
                    item.updating = false
                    return
                }

                this.syncCartTotal(value)
                await this.loadCart()
            } catch (error) {
                item.updating = false
            }
        },

        syncCartTotal(value = {}) {
            const data = value.data || {}
            const totalCart = data.totalCart || value.totalCart

            if (totalCart && totalCart.total_amount !== undefined) {
                this.cartTotalFromApi = totalCart.total_amount
            }
        },

        getStoredVariationLines() {
            if (typeof localStorage === 'undefined') return {}

            try {
                return JSON.parse(localStorage.getItem('shop_cart_variation_lines') || '{}')
            } catch (error) {
                return {}
            }
        },

        saveStoredVariationLines(lines = {}) {
            if (typeof localStorage === 'undefined') return
            localStorage.setItem('shop_cart_variation_lines', JSON.stringify(lines))
        },

        updateStoredVariationLine(item = {}, quantity = 1) {
            const lines = this.getStoredVariationLines()
            const line = lines[item.variationLineKey]

            if (!line) return

            line.quantity = Math.max(1, Number(quantity || 1))
            line.subtotal = Number(line.price || item.price || 0) * line.quantity
            this.saveStoredVariationLines(lines)
        },

        deleteStoredVariationLine(item = {}) {
            const lines = this.getStoredVariationLines()
            delete lines[item.variationLineKey]
            this.saveStoredVariationLines(lines)
        },

        goShopping() {
            this.closeCartDrawer()
            this.$router.push('/shop')
        },

        placeCartOrder() {
            if (!this.cartItems.length) return

            this.closeCartDrawer()
            this.$router.push('/shop/cart')
        },

        scrollTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        },

        showCartMessage(message, type = 'success') {
            if (this.$message) {
                this.$message({
                    message,
                    type,
                    duration: 1200,
                })
            }
        },
    },
}
</script>
