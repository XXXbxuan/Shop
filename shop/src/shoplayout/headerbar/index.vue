<template>
    <header class="shop-header" :class="{ 'shop-header-commodity-mode': isCommodityCatalogPage }">
        <div class="shop-header-inner">
            <RouterLink class="shop-header-logo" :to="{ name: 'ShopHome' }" aria-label="Shop Demo home">
                <img
                    class="shop-header-logo-image"
                    src="https://shopdemoai.xyz/assets/logo-BtJFXMnz.png"
                    alt="Demo Online Shopping Mall"
                >
            </RouterLink>

            <button
                type="button"
                class="shop-mobile-menu-toggle"
                :aria-expanded="isCommodityCatalogPage ? undefined : mobileMenuOpen"
                aria-label="Open mobile category menu"
                @click.stop="handleMobileMenuToggle"
            >
                <i :class="mobileMenuIconClass" aria-hidden="true"></i>
            </button>

            <form
                class="shop-header-search"
                :class="{ open: mobileSearchOpen }"
                @click="openMobileSearch"
                @submit.prevent="submitSearch"
            >
                <i
                    class="shop-header-search-icon"
                    :class="mobileSearchOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-magnifying-glass'"
                    :aria-label="mobileSearchOpen ? 'Close search' : 'Open search'"
                    role="button"
                    tabindex="0"
                    @click.stop="handleHeaderSearchIcon"
                    @keydown.enter.stop.prevent="handleHeaderSearchIcon"
                ></i>
                <input
                    ref="headerSearchInput"
                    v-model.trim="searchKeyword"
                    type="search"
                    placeholder="Cari sumber barang, barangan, pembekal atau pembelian"
                >
                <button type="submit" class="shop-header-search-submit">Cari</button>
            </form>

            <div class="shop-header-actions">
                <button
                    type="button"
                    class="shop-header-icon-btn"
                    aria-label="Cart"
                    @click="openCartDrawer"
                >
                    <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
                </button>

                <div class="shop-header-menu-wrap">
                    <button
                        type="button"
                        class="shop-header-icon-btn"
                        aria-label="Customer support"
                        @click.stop="toggleMenu('support')"
                    >
                        <i class="fa-solid fa-headset" aria-hidden="true"></i>
                    </button>

                    <div v-if="supportMenuOpen" class="shop-header-dropdown shop-header-support-menu" @click.stop>
                        <button type="button" @click="openSupportModal">
                            <i class="fa-solid fa-headset" aria-hidden="true"></i>
                            Khidmat pelanggan
                        </button>
                        <button type="button" @click="openFaqModal">
                            <i class="fa-regular fa-comments" aria-hidden="true"></i>
                            FAQ / Mesej
                        </button>
                    </div>
                </div>

                <div class="shop-header-menu-wrap" data-no-shop-translate>
                    <button
                        type="button"
                        class="shop-header-lang-btn"
                        data-no-shop-translate
                        @click.stop="toggleMenu('language')"
                    >
                        {{ currentLanguageLabel }}
                        <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                    </button>

                    <div
                        v-if="languageMenuOpen"
                        class="shop-header-dropdown shop-header-language-menu"
                        data-no-shop-translate
                        @click.stop
                    >
                        <button
                            v-for="language in languageList"
                            :key="language.value"
                            type="button"
                            data-no-shop-translate
                            :class="{ active: currentLanguageCode === language.value }"
                            @click="changeLanguage(language.value)"
                        >
                            {{ language.label }}
                        </button>
                    </div>
                </div>

                <RouterLink v-if="!isLoggedIn" class="shop-header-login-link" :to="{ name: 'ShopLogin' }">
                    Log in
                </RouterLink>

                <div v-else class="shop-header-menu-wrap">
                    <button
                        type="button"
                        class="shop-header-icon-btn active"
                        aria-label="Profile menu"
                        @click.stop="toggleMenu('profile')"
                    >
                        <i class="fa-regular fa-circle-user" aria-hidden="true"></i>
                    </button>

                    <div v-if="profileMenuOpen" class="shop-header-dropdown shop-header-profile-menu" @click.stop>
                        <button type="button" @click="goProfile">
                            <i class="fa-regular fa-user" aria-hidden="true"></i>
                            Profile
                        </button>
                        <button type="button" @click="openSignModal">
                            <i class="fa-regular fa-calendar" aria-hidden="true"></i>
                            Sign in
                        </button>
                    </div>
                </div>

                <button
                    v-if="isLoggedIn"
                    type="button"
                    class="shop-header-icon-btn"
                    aria-label="Log out"
                    @click="confirmLogout"
                >
                    <i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i>
                </button>
            </div>
        </div>

        <div v-if="supportModalOpen" class="shop-header-modal-backdrop" @click.self="supportModalOpen = false">
            <section class="shop-support-modal" role="dialog" aria-modal="true" aria-label="Online support">
                <button type="button" class="shop-header-modal-close" @click="supportModalOpen = false">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>

                <div class="shop-support-modal-hero">
                    <div class="shop-support-modal-icon">
                        <i class="fa-regular fa-comments" aria-hidden="true"></i>
                    </div>
                    <div>
                        <p>Online Support</p>
                        <h2>Perkhidmatan pelanggan dalam talian</h2>
                    </div>
                </div>

                <div class="shop-support-modal-body">
                    <div class="shop-support-message-head">
                        <span>
                            <i class="fa-solid fa-headset" aria-hidden="true"></i>
                        </span>
                        <strong>Hai, hantar mesej anda di sini. Pasukan Shop Demo akan membantu anda.</strong>
                    </div>

                    <div class="shop-support-language-grid">
                        <button type="button" class="active">English</button>
                        <button type="button">简体中文</button>
                        <button type="button">Melayu</button>
                    </div>

                    <div class="shop-support-input-row">
                        <input v-model.trim="supportMessage" type="text" placeholder="Masukkan mesej anda">
                        <button type="button" @click="sendSupportMessage">
                            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </section>
        </div>

        <div v-if="faqModalOpen" class="shop-header-modal-backdrop" @click.self="faqModalOpen = false">
            <section class="shop-faq-modal" role="dialog" aria-modal="true" aria-label="FAQ message">
                <button type="button" class="shop-header-modal-close" @click="faqModalOpen = false">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>

                <aside class="shop-faq-sidebar">
                    <div class="shop-faq-sidebar-title">
                        <span></span>
                        <strong>Shop Demo</strong>
                    </div>

                    <button
                        v-for="item in faqContacts"
                        :key="item.name"
                        type="button"
                        :class="{ active: activeFaqContact === item.name }"
                        @click="activeFaqContact = item.name"
                    >
                        <span class="shop-faq-avatar">{{ item.name.slice(0, 1) }}</span>
                        <span>
                            <strong>{{ item.name }}</strong>
                            <small>{{ item.preview }}</small>
                        </span>
                    </button>
                </aside>

                <div class="shop-faq-chat">
                    <div class="shop-faq-chat-head">
                        <div>
                            <p>FAQ / Mesej</p>
                            <h2>{{ activeFaqContact }}</h2>
                        </div>
                        <span>Online</span>
                    </div>

                    <div class="shop-faq-chat-body">
                        <div class="shop-faq-bubble support">
                            Hi, welcome to Shop Demo. Choose a topic or send us a message.
                        </div>
                        <div class="shop-faq-topic-grid">
                            <button type="button">Order status</button>
                            <button type="button">Payment</button>
                            <button type="button">Shipping</button>
                            <button type="button">Refund</button>
                        </div>
                        <div class="shop-faq-bubble user">
                            I need help with my shopping account.
                        </div>
                    </div>

                    <div class="shop-faq-input-row">
                        <input v-model.trim="faqMessage" type="text" placeholder="Write something...">
                        <button type="button" @click="sendFaqMessage">
                            Send
                        </button>
                    </div>
                </div>
            </section>
        </div>

        <div v-if="signModalOpen" class="shop-header-modal-backdrop" @click.self="signModalOpen = false">
            <section class="shop-sign-modal" role="dialog" aria-modal="true" aria-label="Member sign in">
                <button type="button" class="shop-header-modal-close" @click="signModalOpen = false">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>

                <p class="shop-sign-kicker">Member Sign In</p>
                <h2>Sign in</h2>
                <p class="shop-sign-subtitle">
                    Cumulative sign-in <strong>{{ totalSign }}</strong> sky
                </p>

                <div class="shop-sign-day-grid">
                    <button
                        v-for="(day, index) in signDayList"
                        :key="day.days || index"
                        type="button"
                        class="shop-sign-day"
                        :class="{
                            active: day.sign,
                            available: canSignDay(index),
                            locked: !day.sign && !canSignDay(index)
                        }"
                        :disabled="signSubmitting || day.sign || !canSignDay(index)"
                        @click="handleSignIn"
                    >
                        {{ day.days }}day
                    </button>
                </div>

                <button type="button" class="shop-sign-detail-btn" @click="signDetailsOpen = !signDetailsOpen">
                    <i class="fa-solid fa-file-lines" aria-hidden="true"></i>
                    {{ signDetailsOpen ? 'Hide details' : 'Read details' }}
                </button>

                <div v-if="signDetailsOpen" class="shop-sign-details">
                    <p>
                        Join Shop Demo cross-border e-commerce member sign-in. Sign in daily to record your activity and unlock member rewards when available.
                    </p>
                    <p>
                        Sign-in availability depends on the server record. If a day is already completed, it will be marked in orange.
                    </p>
                </div>
            </section>
        </div>

        <ShopCartDrawer ref="shopCartDrawer" />
    </header>
</template>

<script>
import ShopCartDrawer from '@/components/shop/ShopCartDrawer.vue'
import { postShopApi } from '@/api/shop.js'
import { getItem, setItem, removeItem } from '@/system/store/localstorage.js'
import { getCurrentShopLanguage, setCurrentShopLanguage } from '@/system/engine/shopLanguage.js'

export default {
    name: 'ShopHeaderBar',

    props: {
        mobileMenuOpen: {
            type: Boolean,
            default: false,
        },
    },

    emits: ['toggle-mobile-menu'],

    components: {
        ShopCartDrawer,
    },

    data() {
        return {
            searchKeyword: '',
            mobileSearchOpen: false,
            supportMenuOpen: false,
            languageMenuOpen: false,
            profileMenuOpen: false,
            supportModalOpen: false,
            faqModalOpen: false,
            signModalOpen: false,
            signDetailsOpen: false,
            signSubmitting: false,
            supportMessage: '',
            faqMessage: '',
            activeFaqContact: 'Support Team',
            authToken: '',
            authTimer: null,
            currentShopLanguage: getCurrentShopLanguage(),
            signInfo: {
                dayList: [],
                todaySign: false,
                totalSign: 0,
            },
            languageList: [
                {
                    value: 'cn',
                    label: '中文',
                },
                {
                    value: 'en',
                    label: 'EN',
                },
                {
                    value: 'ms',
                    label: 'MY',
                },
            ],
            faqContacts: [
                {
                    name: 'Support Team',
                    preview: 'Account, order and payment help',
                },
                {
                    name: 'Order Help',
                    preview: 'Track your order and delivery status',
                },
                {
                    name: 'Payment Help',
                    preview: 'Wallet, bank and payment questions',
                },
            ],
        }
    },

    computed: {
        isCommodityCatalogPage() {
            const path = this.$route && this.$route.path ? this.$route.path : ''
            const name = this.$route && this.$route.name ? this.$route.name : ''

            return name === 'ShopCommodity'
                || name === 'ShopDiscount'
                || name === 'ShopProductSearch'
                || path === '/shop/commodity'
                || path === '/shop/discount'
                || path === '/product_search'
        },

        mobileMenuIconClass() {
            if (this.isCommodityCatalogPage) {
                return 'fa-solid fa-bars'
            }

            return this.mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'
        },

        currentLanguage() {
            return this.currentLanguageCode
        },

        currentLanguageCode() {
            return this.normalizeHeaderLanguage(this.currentShopLanguage || getCurrentShopLanguage())
        },

        currentLanguageLabel() {
            const current = this.languageList.find((item) => item.value === this.currentLanguageCode)

            return current ? current.label : 'MY'
        },

        isLoggedIn() {
            return Boolean(this.authToken)
        },

        signDayList() {
            const list = this.signInfo && Array.isArray(this.signInfo.dayList)
                ? this.signInfo.dayList
                : []

            if (list.length) {
                return list
            }

            return [
                { days: 1, sign: false },
                { days: 2, sign: false },
                { days: 3, sign: false },
                { days: 4, sign: false },
                { days: 5, sign: false },
                { days: 6, sign: false },
                { days: 7, sign: false },
            ]
        },

        todaySign() {
            return Boolean(this.signInfo && this.signInfo.todaySign)
        },

        totalSign() {
            return Number(this.signInfo && this.signInfo.totalSign ? this.signInfo.totalSign : 0)
        },

        firstUnsignedDayIndex() {
            const index = this.signDayList.findIndex((day) => !day.sign)

            return index < 0 ? -1 : index
        },
    },

    mounted() {
        this.refreshAuthToken()
        this.authTimer = window.setInterval(this.refreshAuthToken, 700)
        document.addEventListener('click', this.handleOutsideClick)
        window.addEventListener('storage', this.refreshAuthToken)
        window.addEventListener('shop-auth-refresh', this.refreshAuthToken)
        window.addEventListener('shop-open-support', this.openSupportModal)
        window.addEventListener('shop-open-faq', this.openFaqModal)
        window.addEventListener('shop-mobile-search-open', this.openMobileSearch)
        window.addEventListener('shop-language-changed', this.syncHeaderLanguage)
        this.syncHeaderLanguage()
    },

    beforeUnmount() {
        if (this.authTimer) {
            window.clearInterval(this.authTimer)
        }

        document.removeEventListener('click', this.handleOutsideClick)
        window.removeEventListener('storage', this.refreshAuthToken)
        window.removeEventListener('shop-auth-refresh', this.refreshAuthToken)
        window.removeEventListener('shop-open-support', this.openSupportModal)
        window.removeEventListener('shop-open-faq', this.openFaqModal)
        window.removeEventListener('shop-mobile-search-open', this.openMobileSearch)
        window.removeEventListener('shop-language-changed', this.syncHeaderLanguage)
    },

    methods: {
        getSavedToken() {
            const tokenKeys = [
                'authSignToken',
                'auth_sign_token',
                'signToken',
                'sign_token',
                'accessToken',
                'access_token',
                'memberToken',
                'member_token',
                'userToken',
                'user_token',
                'loginToken',
                'login_token',
                'thisToken',
                'this_token',
                'apiToken',
                'api_token',
                'fToken',
                'f_token',
                'token',
            ]

            for (const key of tokenKeys) {
                const token = getItem(key)

                if (token) {
                    return token
                }
            }

            return ''
        },

        refreshAuthToken() {
            this.authToken = this.getSavedToken()
        },

        normalizeHeaderLanguage(language) {
            const value = String(language || '').toLowerCase()

            if (value === 'cn' || value === 'zh' || value === 'zh-cn' || value === 'zh_cn') {
                return 'cn'
            }

            if (value === 'en' || value === 'en-us' || value === 'en_us') {
                return 'en'
            }

            if (value === 'ms' || value === 'bm' || value === 'my' || value === 'ms-my' || value === 'ms_my') {
                return 'ms'
            }

            return 'ms'
        },

        syncHeaderLanguage(event = null) {
            const language = event && event.detail
                ? event.detail
                : getCurrentShopLanguage()

            this.currentShopLanguage = this.normalizeHeaderLanguage(language)
        },

        handleOutsideClick(event) {
            if (this.$el && this.$el.contains(event.target)) {
                return
            }

            this.mobileSearchOpen = false
            this.closeMenus()
        },

        closeMenus() {
            this.supportMenuOpen = false
            this.languageMenuOpen = false
            this.profileMenuOpen = false
        },

        toggleMenu(type) {
            const support = type === 'support' ? !this.supportMenuOpen : false
            const language = type === 'language' ? !this.languageMenuOpen : false
            const profile = type === 'profile' ? !this.profileMenuOpen : false

            this.supportMenuOpen = support
            this.languageMenuOpen = language
            this.profileMenuOpen = profile
        },

        handleMobileMenuToggle() {
            if (this.isCommodityCatalogPage) {
                window.dispatchEvent(new CustomEvent('shop-mobile-category-toggle'))
                return
            }

            this.$emit('toggle-mobile-menu')
        },

        handleHeaderSearchIcon() {
            if (this.mobileSearchOpen) {
                this.closeMobileSearch()
                return
            }

            this.openMobileSearch()
        },

        closeMobileSearch() {
            this.mobileSearchOpen = false
            this.searchKeyword = ''

            if (this.$refs.headerSearchInput && typeof this.$refs.headerSearchInput.blur === 'function') {
                this.$refs.headerSearchInput.blur()
            }
        },

        openMobileSearch() {
            this.mobileSearchOpen = true

            this.$nextTick(() => {
                if (this.$refs.headerSearchInput && typeof this.$refs.headerSearchInput.focus === 'function') {
                    this.$refs.headerSearchInput.focus()
                }
            })
        },

        submitSearch() {
            if (!this.mobileSearchOpen && window.matchMedia && window.matchMedia('(max-width: 48em)').matches) {
                this.openMobileSearch()
                return
            }

            const keyword = this.searchKeyword.trim()

            if (!keyword) return

            this.$router.push({
                path: '/product_search',
                query: {
                    keyword,
                },
            })
        },

        openCartDrawer() {
            const drawer = this.$refs.shopCartDrawer

            if (drawer) {
                const methodList = [
                    'openDrawer',
                    'openCart',
                    'open',
                    'showDrawer',
                    'showCart',
                    'handleOpen',
                ]

                for (const methodName of methodList) {
                    if (typeof drawer[methodName] === 'function') {
                        drawer[methodName]()
                        return
                    }
                }

                const stateList = [
                    'visible',
                    'drawerVisible',
                    'cartVisible',
                    'show',
                    'openState',
                    'isOpen',
                ]

                stateList.forEach((stateName) => {
                    if (Object.prototype.hasOwnProperty.call(drawer, stateName)) {
                        drawer[stateName] = true
                    }
                })
            }

            window.dispatchEvent(new CustomEvent('shop-cart-open'))
            window.dispatchEvent(new CustomEvent('shop-cart-refresh', {
                detail: {
                    open: true,
                },
            }))
        },

        openSupportModal() {
            this.closeMenus()
            this.supportModalOpen = true
        },

        openFaqModal() {
            this.closeMenus()
            this.faqModalOpen = true
        },

        sendSupportMessage() {
            if (!this.supportMessage) return

            this.$message.success('Message sent')
            this.supportMessage = ''
        },

        sendFaqMessage() {
            if (!this.faqMessage) return

            this.$message.success('Message sent')
            this.faqMessage = ''
        },

        changeLanguage(language) {
            const nextLanguage = this.normalizeHeaderLanguage(language)
            const savedLanguage = setCurrentShopLanguage(nextLanguage) || nextLanguage
            const headerLanguage = this.normalizeHeaderLanguage(savedLanguage)

            this.currentShopLanguage = headerLanguage
            setItem('currenttemplateLanguage', headerLanguage)
            this.languageMenuOpen = false

            if (this.$i18n) {
                this.$i18n.locale = headerLanguage
            }

            window.dispatchEvent(new CustomEvent('shop-language-changed', {
                detail: headerLanguage,
            }))
        },

        goProfile() {
            this.closeMenus()
            this.$router.push({ name: 'ShopProfile' })
        },

        async openSignModal() {
            if (!this.isLoggedIn) {
                this.$router.push({ name: 'ShopLogin' })
                return
            }

            this.closeMenus()
            this.signModalOpen = true
            await this.loadSignInfo()
        },

        unwrapResponse(response) {
            if (!response) return {}

            if (response.data && response.valid === undefined) {
                return response.data
            }

            return response
        },

        async loadSignInfo() {
            try {
                const response = await postShopApi('app/account/sign', { code: '' }, this.currentLanguage)
                const data = this.unwrapResponse(response)
                this.signInfo = data && data.data ? data.data : data
            } catch (error) {
                console.error(error)
            }
        },

        canSignDay(index) {
            return !this.todaySign && index === this.firstUnsignedDayIndex
        },

        markTodaySigned() {
            const currentFirstIndex = this.firstUnsignedDayIndex
            const list = this.signDayList.map((day, index) => {
                if (index === currentFirstIndex) {
                    return {
                        ...day,
                        sign: true,
                    }
                }

                return day
            })

            this.signInfo = {
                ...this.signInfo,
                dayList: list,
                todaySign: true,
                totalSign: this.totalSign + 1,
            }
        },

        getReturnMessage(data) {
            if (data && data.data && data.data.returnMsg) {
                return data.data.returnMsg
            }

            if (data && data.returnMsg) {
                return data.returnMsg
            }

            if (data && data.error) {
                return data.error
            }

            return ''
        },

        async handleSignIn() {
            if (this.signSubmitting || this.todaySign) return

            this.signSubmitting = true

            try {
                const response = await postShopApi('app/account/sign/DBadd', { keyword: '' }, this.currentLanguage)
                const data = this.unwrapResponse(response)

                if (data && data.valid) {
                    this.markTodaySigned()
                    this.$message.success(this.getReturnMessage(data) || 'Action Success')
                    await this.loadSignInfo()
                } else {
                    this.$message.warning(this.getReturnMessage(data) || 'Sign in failed')
                }
            } catch (error) {
                console.error(error)
                this.$message.error('Sign in failed')
            } finally {
                this.signSubmitting = false
            }
        },

        confirmLogout() {
            this.$confirm('Are you sure you want to log out?', 'Log out', {
                confirmButtonText: 'Log out',
                cancelButtonText: 'Cancel',
                type: 'warning',
            }).then(() => {
                removeItem('authSignToken')
                removeItem('tokenExpire')
                removeItem('token')
                removeItem('fToken')
                this.refreshAuthToken()
                this.$router.push({ name: 'ShopHome' })
            }).catch(() => {})
        },
    },
}
</script>
