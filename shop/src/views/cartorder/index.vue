<template>
    <main class="shop-checkout-page">
        <section class="shop-checkout-hero">
            <button type="button" class="shop-checkout-back shop-checkout-back-fixed" @click="$router.push('/shop/cart')">
                <i class="fa-solid fa-arrow-left"></i>
                Back
            </button>

            <div>
                <h1>Place An Order</h1>
            </div>
        </section>

        <section class="shop-checkout-layout">
            <div class="shop-checkout-main">
                <article class="shop-checkout-card">
                    <div class="shop-checkout-card-head">
                        <div>
                            <h2>Received Address</h2>
                        </div>

                        <button
                            type="button"
                            class="shop-checkout-add-address"
                            aria-label="Tambah alamat"
                            @click="openAddressForm"
                        >
                            <i class="fa-solid fa-plus"></i>
                        </button>

                        <button
                            v-if="addressList.length > 1"
                            type="button"
                            class="shop-checkout-text-btn"
                            @click="addressOpen = !addressOpen"
                        >
                            {{ addressOpen ? 'Close' : 'Change' }}
                        </button>
                    </div>

                    <div v-if="loadingAddress" class="shop-checkout-muted-box">
                        Loading address...
                    </div>

                    <div v-else-if="!addressList.length" class="shop-checkout-muted-box">
                        No saved address found. Please add an address in profile first.
                    </div>

                    <div v-else class="shop-checkout-address-wrap">
                        <button
                            type="button"
                            class="shop-checkout-address active"
                            @click="addressOpen = !addressOpen"
                        >
                            <strong>{{ selectedAddress.name }}</strong>
                            <span>{{ selectedAddress.phone }}</span>
                            <p>{{ selectedAddress.fullAddress }}</p>
                            <small v-if="selectedAddress.isDefault">Default</small>
                        </button>

                        <div v-if="addressOpen" class="shop-checkout-address-list">
                            <button
                                v-for="address in addressList"
                                :key="address.code"
                                type="button"
                                class="shop-checkout-address"
                                :class="{ active: selectedAddressCode === address.code }"
                                @click="chooseAddress(address.code)"
                            >
                                <strong>{{ address.name }}</strong>
                                <span>{{ address.phone }}</span>
                                <p>{{ address.fullAddress }}</p>
                                <small v-if="address.isDefault">Default</small>
                            </button>
                        </div>
                    </div>
                </article>

                <article class="shop-checkout-card">
                    <div class="shop-checkout-card-head">
                        <div>
                            <h2>Order Items</h2>
                        </div>
                    </div>

                    <div v-if="loadingCart" class="shop-checkout-muted-box">
                        Loading cart items...
                    </div>

                    <div v-else-if="!cartItems.length" class="shop-checkout-muted-box">
                        Your shopping cart is empty.
                    </div>

                    <div v-else class="shop-checkout-items">
                        <article
                            v-for="item in cartItems"
                            :key="item.id || item.code"
                            class="shop-checkout-item"
                            :class="{ selected: true }"
                        >
                            <div class="shop-checkout-item-image">
                                <img v-if="item.image" :src="item.image" :alt="item.name">
                                <i v-else class="fa-regular fa-image"></i>
                            </div>

                            <div class="shop-checkout-item-info">
                                <h3 :title="item.name">{{ shortName(item.name, 82) }}</h3>
                                <p class="shop-checkout-spec">
                                    <strong>Specification:</strong>
                                    <span
                                        v-for="line in specificationLines(item)"
                                        :key="line"
                                    >
                                        {{ line }}
                                    </span>
                                </p>
                                <strong class="shop-checkout-item-price">${{ priceText(item.price) }}</strong>
                            </div>

                            <div class="shop-checkout-qty-readonly">
                                <span>Qty</span>
                                <strong>{{ item.quantity }}</strong>
                            </div>

                            <div class="shop-checkout-item-total">
                                <span>Subtotal</span>
                                <strong>${{ priceText(item.subtotal) }}</strong>
                            </div>
                        </article>
                    </div>
                </article>

                <article class="shop-checkout-card">
                    <div class="shop-checkout-card-head">
                        <div>
                            <h2>Delivery Method</h2>
                        </div>
                    </div>

                    <div class="shop-checkout-shipping-list">
                        <label
                            v-for="option in shippingOptions"
                            :key="option.key"
                            class="shop-checkout-shipping"
                            :class="{ active: selectedShipping === option.key }"
                        >
                            <input type="radio" :value="option.key" v-model="selectedShipping">
                            <span>
                                <strong>{{ option.label }}</strong>
                                <small>{{ option.desc }}</small>
                            </span>
                            <b v-if="freeShipping">
                                <del>${{ priceText(option.price) }}</del>
                                FREE
                            </b>
                            <b v-else>${{ priceText(option.price) }}</b>
                        </label>
                    </div>
                </article>

                <article class="shop-checkout-card">
                    <div class="shop-checkout-card-head">
                        <div>
                            <h2>Payment Method</h2>
                        </div>
                    </div>

                    <div class="shop-payment-list">
                        <button
                            type="button"
                            class="shop-payment-option"
                            :class="{ active: paymentMethod === 'wallet' }"
                            @click="selectWallet"
                        >
                            <span>
                                <i class="fa-solid fa-wallet"></i>
                                Wallet Payment
                            </span>
                            <strong> ${{ priceText(walletBalance) }}</strong>
                        </button>

                        <button
                            type="button"
                            class="shop-payment-option"
                            :class="{ active: paymentMethod === 'bank' }"
                            @click="toggleBankPanel"
                        >
                            <span>
                                <i class="fa-solid fa-building-columns"></i>
                                {{ selectedBank ? selectedBank : 'Bank Transfer' }}
                            </span>
                            <strong>{{ bankPanelOpen ? 'Choose Bank' : 'Change' }}</strong>
                        </button>

                        <div v-if="bankPanelOpen" class="shop-bank-panel">
                            <button
                                v-for="bank in bankList"
                                :key="bank"
                                type="button"
                                :class="{ active: selectedBank === bank }"
                                @click="selectBank(bank)"
                            >
                                {{ bank }}
                            </button>
                        </div>
                    </div>
                </article>
            </div>

            <aside class="shop-order-summary-card">
                <div class="shop-order-summary-head">
                    <h2>Order Summary</h2>
                </div>

                <div class="shop-summary-lines">
                    <div>
                        <span>Selected Items</span>
                        <strong>{{ selectedItems.length }}</strong>
                    </div>
                    <div>
                        <span>Product Amount</span>
                        <strong>${{ priceText(productAmount) }}</strong>
                    </div>
                    <div>
                        <span>Discount</span>
                        <strong>-${{ priceText(discountAmount) }}</strong>
                    </div>
                    <div>
                        <span>Tax</span>
                        <strong>+${{ priceText(taxAmount) }}</strong>
                    </div>
                    <div>
                        <span>Shipping</span>
                        <strong>+${{ priceText(shippingAmount) }}</strong>
                    </div>
                </div>

                <div class="shop-summary-total">
                    <span>Total</span>
                    <strong>${{ priceText(orderTotal) }}</strong>
                </div>

                <button
                    type="button"
                    class="shop-summary-submit"
                    :disabled="!canSubmitOrder"
                    @click="openReviewModal"
                >
                    Checkout
                </button>

                <small class="shop-summary-note">
                    By placing this order, you confirm the selected address, items and payment method.
                </small>
            </aside>
        </section>

        <div v-if="reviewModalOpen" class="shop-review-backdrop">
            <section class="shop-review-modal">
                <button type="button" class="shop-review-close" @click="reviewModalOpen = false">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <h2>Review Order Information</h2>

                <div class="shop-review-lines">
                    <div>
                        <span>Delivery Address:</span>
                        <strong>{{ selectedAddress.fullAddress || '-' }}</strong>
                    </div>
                    <div>
                        <span>Delivery Method:</span>
                        <strong>{{ selectedShippingOption.label }}</strong>
                    </div>
                    <div>
                        <span>Payment Method:</span>
                        <strong>{{ paymentLabel }}</strong>
                    </div>
                    <div>
                        <span>Selected Items:</span>
                        <strong>{{ selectedItems.length }} item(s)</strong>
                    </div>
                    <div>
                        <span>Total Amount:</span>
                        <strong>${{ priceText(orderTotal) }}</strong>
                    </div>
                </div>

                <div class="shop-review-actions">
                    <button type="button" class="primary" :disabled="submittingOrder" @click="submitOrder">
                        {{ submittingOrder ? 'Submitting...' : 'Place Order' }}
                    </button>
                    <button type="button" @click="reviewModalOpen = false">
                        Edit Order
                    </button>
                </div>
            </section>
        </div>

        <div
            v-if="addressModalOpen"
            class="shop-checkout-address-backdrop"
            @click.self="closeAddressForm"
        >
            <section class="shop-checkout-address-modal">
                <button type="button" class="shop-review-close" @click="closeAddressForm">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <div class="shop-checkout-address-modal-head">
                    <p>RECEIVER ADDRESS</p>
                    <h2>Alamat tambahan</h2>
                </div>

                <div class="shop-checkout-address-form">
                    <label>
                        Nama penerima
                        <input v-model="addressForm.name" type="text" placeholder="Nama penerima">
                    </label>

                    <label>
                        E-mel
                        <input v-model="addressForm.email" type="email" placeholder="E-mel">
                    </label>

                    <label>
                        Prefix telefon
                        <select v-model="addressForm.phone_prefix">
                            <option
                                v-for="country in phonePrefixOptions"
                                :key="country.value"
                                :value="country.value"
                            >
                                {{ country.label }}
                            </option>
                        </select>
                    </label>

                    <label>
                        Nombor telefon
                        <input v-model="addressForm.phone_mobile" type="text" placeholder="Nombor telefon">
                    </label>

                    <label class="span-2">
                        Negara
                        <select v-model="addressForm.country_id">
                            <option value="">Pilih negara</option>
                            <option
                                v-for="country in countryList"
                                :key="country.id || country.code || country.name"
                                :value="country.id || country.code || country.name"
                            >
                                {{ country.name || country.country_name || country.label }}
                            </option>
                        </select>
                    </label>

                    <label class="span-2">
                        Alamat terperinci
                        <textarea v-model="addressForm.address" placeholder="Alamat terperinci"></textarea>
                    </label>

                    <label class="shop-checkout-address-default">
                        <input v-model="addressForm.is_default" type="checkbox">
                        <span>Tetapkan sebagai alamat lalai</span>
                    </label>

                    <button type="button" :disabled="addressSubmitting" @click="submitAddressForm">
                        {{ addressSubmitting ? 'Menghantar...' : 'Hantar' }}
                    </button>
                </div>
            </section>
        </div>
    </main>
</template>

<script>
import {
    getCommonProgress,
    getFallbackPhonePrefixOptions,
    extractPhonePrefixOptions,
} from '@/api/shop.js'

export default {
    name: 'ShopCartOrder',

    data() {
        return {
            loadingCart: false,
            loadingAddress: false,
            submittingOrder: false,
            addressModalOpen: false,
            addressSubmitting: false,
            cartItems: [],
            addressList: [],
            countryList: [],
            selectedCartIds: [],
            selectedAddressCode: '',
            selectAll: true,
            addressOpen: false,
            selectedShipping: 'standard',
            paymentMethod: 'wallet',
            bankPanelOpen: false,
            selectedBank: '',
            walletBalance: 0,
            reviewModalOpen: false,
            checkoutSummary: null,
            addressForm: this.emptyAddressForm(),
            shippingOptions: [
                {
                    key: 'standard',
                    label: 'Standard Shipping',
                    desc: '3-5 business days',
                    price: 6,
                },
                {
                    key: 'express',
                    label: 'Express Shipping',
                    desc: '2-3 business days',
                    price: 10,
                },
                {
                    key: 'priority',
                    label: 'Priority Shipping',
                    desc: '1 business day',
                    price: 15,
                },
            ],
            bankList: [
                'Public Bank',
                'Maybank',
                'CIMB Bank',
                'Hong Leong Bank',
                'RHB Bank',
                'AmBank',
            ],
            phonePrefixOptions: getFallbackPhonePrefixOptions(),
        }
    },

    computed: {
        currentLanguage() {
            if (this.$i18n && this.$i18n.locale) {
                return this.$i18n.locale
            }

            return 'ms'
        },

        selectedAddress() {
            return this.addressList.find((item) => item.code === this.selectedAddressCode) || {}
        },

        selectedItems() {
            return this.cartItems.filter((item) => this.selectedCartIds.includes(item.id))
        },

        selectedShippingOption() {
            return this.shippingOptions.find((item) => item.key === this.selectedShipping) || this.shippingOptions[0]
        },

        productAmount() {
            return this.selectedItems.reduce((sum, item) => sum + Number(item.subtotal || 0), 0)
        },

        discountAmount() {
            return 0
        },

        taxAmount() {
            return 0
        },

        shippingAmount() {
            if (!this.selectedItems.length) return 0
            if (this.freeShipping) return 0

            return Number(this.selectedShippingOption.price || 0)
        },

        freeShipping() {
            return this.productAmount >= 30
        },

        orderTotal() {
            return Math.max(0, this.productAmount - this.discountAmount + this.taxAmount + this.shippingAmount)
        },

        paymentLabel() {
            if (this.paymentMethod === 'bank') {
                return this.selectedBank ? `Bank Transfer - ${this.selectedBank}` : 'Bank Transfer'
            }

            return `Wallet Balance ($${this.priceText(this.walletBalance)})`
        },

        canSubmitOrder() {
            if (!this.selectedItems.length) return false
            if (!this.selectedAddressCode) return false
            if (this.paymentMethod === 'bank' && !this.selectedBank) return false

            return true
        },
    },

    mounted() {
        this.loadPhonePrefixOptions()
        this.loadPageData()
    },

    methods: {
        loadPhonePrefixOptions() {
            getCommonProgress(this.currentLanguage)
                .then((value) => {
                    const options = extractPhonePrefixOptions(value || {})

                    this.phonePrefixOptions = options

                    if (!options.some((item) => item.value === this.addressForm.phone_prefix)) {
                        this.addressForm.phone_prefix = options[0] ? options[0].value : '60'
                    }
                })
                .catch(() => {})
        },

        postApi(path, payload = {}) {
            const postData = {
                data: JSON.stringify(payload),
                language: this.currentLanguage,
            }

            if (this.$m && typeof this.$m.postMethod === 'function') {
                return this.$m.postMethod(path, postData)
            }

            return Promise.reject(new Error('postMethod is not available'))
        },

        loadPageData() {
            this.loadCart()
            this.loadAddress()
            this.loadProfile()
            this.postApi('app/shopping/cart/order', this.emptyOrderPayload()).catch(() => {})
        },

        emptyOrderPayload() {
            return {
                phone_number: '',
                payment_method: '',
                code: '',
                quantity: '',
                address_code: '',
                product: '',
                ids: [],
            }
        },

        emptyAddressForm() {
            return {
                name: '',
                phone_prefix: '60',
                phone_mobile: '',
                email: '',
                country_id: '',
                country: '',
                address: '',
                is_default: false,
            }
        },

        async loadCart() {
            this.loadingCart = true

            try {
                const value = await this.postApi('app/shopping/cart', { min: '1' })

                if (!value || value.valid === false || value.error) {
                    this.cartItems = []
                    this.selectedCartIds = []
                    return
                }

                const data = value.data || {}
                this.cartItems = this.applyStoredVariationLines(
                    this.extractList(data).map((item) => this.normalizeCartItem(item))
                )
                const storedIds = this.getCheckoutSelectedIds()

                if (storedIds.length) {
                    this.cartItems = this.cartItems.filter((item) => storedIds.includes(item.id))
                    this.selectedCartIds = this.cartItems.map((item) => item.id).filter(Boolean)
                } else {
                    this.selectedCartIds = this.cartItems.map((item) => item.id).filter(Boolean)
                }

                this.checkoutSummary = this.getCheckoutSummary()
                this.selectAll = true
            } catch (error) {
                this.cartItems = []
                this.selectedCartIds = []
            } finally {
                this.loadingCart = false
            }
        },

        async loadAddress() {
            this.loadingAddress = true

            try {
                const value = await this.postApi('app/account/address', this.emptyOrderPayload())

                if (!value || value.valid === false || value.error) {
                    this.addressList = []
                    return
                }

                const data = value.data || {}
                this.addressList = this.extractList(data).map((item) => this.normalizeAddress(item))
                this.countryList = data.countryList || data.country_list || this.countryList

                const defaultAddress = this.addressList.find((item) => item.isDefault)
                const firstAddress = defaultAddress || this.addressList[0]

                if (firstAddress) {
                    this.selectedAddressCode = firstAddress.code
                }
            } catch (error) {
                this.addressList = []
            } finally {
                this.loadingAddress = false
            }
        },

        async loadProfile() {
            try {
                const value = await this.postApi('app/account/profile', { action: '' })

                if (!value || value.valid === false || value.error) return

                const data = value.data || {}
                const profile = data.profile || data.member || data.user || data

                this.walletBalance = Number(
                    profile.balance
                    || profile.wallet_balance
                    || profile.wallet
                    || profile.credit
                    || profile.amount
                    || 0
                )
            } catch (error) {}
        },

        extractList(data = {}) {
            const nestedData = data.data || {}
            const candidates = [
                data.dataList,
                data.list,
                data.records,
                data.rows,
                data.cartList,
                data.addressList,
                data.address_list,
                data.product,
                data.products,
                data.data,
                nestedData.dataList,
                nestedData.list,
                nestedData.records,
                nestedData.rows,
                nestedData.addressList,
                nestedData.address_list,
            ]

            for (const candidate of candidates) {
                if (Array.isArray(candidate)) return candidate
            }

            return this.findArray(data)
        },

        findArray(source, depth = 0) {
            if (!source || depth > 5) return []

            if (Array.isArray(source)) return source
            if (typeof source !== 'object') return []

            for (const value of Object.values(source)) {
                const list = this.findArray(value, depth + 1)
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
                image: storedMeta.image || this.findImage(item),
                price,
                quantity,
                subtotal,
                specification: this.getCartSpecification(item, storedMeta),
                product_option1_code: item.product_option1_code || item.option1_code || '',
                product_option1_name: item.product_option1_name || item.option1_name || storedMeta.option1 || '',
                product_option2_code: item.product_option2_code || item.option2_code || '',
                product_option2_name: item.product_option2_name || item.option2_name || storedMeta.option2 || '',
                updating: false,
            }
        },

        getCheckoutSelectedIds() {
            if (typeof sessionStorage === 'undefined') return []

            try {
                return JSON.parse(sessionStorage.getItem('shop_checkout_selected_ids') || '[]')
            } catch (error) {
                return []
            }
        },

        getCheckoutSummary() {
            if (typeof sessionStorage === 'undefined') return null

            try {
                return JSON.parse(sessionStorage.getItem('shop_checkout_summary') || 'null')
            } catch (error) {
                return null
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

        specificationLines(item = {}) {
            const text = item.specification || '-'

            if (text === '-') return [text]

            return String(text)
                .split(/\s*\/\s*|\s*,\s*|\s*\|\s*/)
                .map((line) => line.trim())
                .filter(Boolean)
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

        normalizeAddress(item = {}) {
            const code = item.code || item.address_code || item.id || ''
            const name = item.name || item.full_name || item.receiver || item.receiver_name || item.username || item.user_name || 'Receiver'
            const phone = item.phone_number || item.phone || item.mobile || item.contact || ''
            const addressParts = [
                item.address,
                item.address_detail,
                item.detail,
                item.street,
                item.city,
                item.state,
                item.country,
                item.postcode,
                item.zipcode,
            ].filter(Boolean)

            return {
                ...item,
                code,
                name,
                phone,
                fullAddress: item.full_address || item.fullAddress || addressParts.join(' ') || '-',
                isDefault: item.is_default === 1 || item.is_default === '1' || item.default === 1 || item.default === '1',
            }
        },

        findImage(item = {}) {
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
            if (url.startsWith('http')) return url
            if (url.startsWith('/')) return `https://gallery.shopdemoai.xyz${url}`
            return `https://gallery.shopdemoai.xyz/${url}`
        },

        chooseAddress(code) {
            this.selectedAddressCode = code
            this.addressOpen = false
        },

        openAddressForm() {
            this.addressForm = this.emptyAddressForm()
            this.addressModalOpen = true

            if (!this.countryList.length) {
                this.loadAddress()
            }
        },

        closeAddressForm() {
            if (this.addressSubmitting) return

            this.addressModalOpen = false
            this.addressForm = this.emptyAddressForm()
        },

        cleanAddressPayload() {
            const selectedCountry = this.countryList.find((country) => {
                const value = country.id || country.code || country.name
                return String(value) === String(this.addressForm.country_id)
            }) || {}

            return {
                id: '',
                code: '',
                name: this.addressForm.name || '',
                phone_prefix: this.addressForm.phone_prefix || '',
                phone_mobile: this.addressForm.phone_mobile || '',
                email: this.addressForm.email || '',
                country_id: this.addressForm.country_id || '',
                country: this.addressForm.country || selectedCountry.name || selectedCountry.country_name || '',
                address: this.addressForm.address || '',
                is_default: !!this.addressForm.is_default,
            }
        },

        async submitAddressForm() {
            const payload = this.cleanAddressPayload()

            if (!payload.name || !payload.phone_mobile || !payload.address) {
                this.showMessage('Sila lengkapkan alamat penerima', 'warning')
                return
            }

            this.addressSubmitting = true

            try {
                const value = await this.postApi('app/account/address/DBadd', payload)

                if (!value || value.valid === false || value.error) {
                    this.showMessage('Alamat gagal dihantar', 'warning')
                    return
                }

                this.showMessage('Alamat berjaya dihantar')
                this.addressModalOpen = false
                this.addressForm = this.emptyAddressForm()
                await this.loadAddress()

                const latest = this.addressList[0]

                if (latest && latest.code) {
                    this.selectedAddressCode = latest.code
                }
            } catch (error) {
                this.showMessage('Alamat gagal dihantar', 'warning')
            } finally {
                this.addressSubmitting = false
            }
        },

        toggleSelectAll() {
            if (this.selectAll) {
                this.selectedCartIds = this.cartItems.map((item) => item.id).filter(Boolean)
            } else {
                this.selectedCartIds = []
            }
        },

        syncSelectAll() {
            this.selectAll = this.cartItems.length > 0 && this.selectedCartIds.length === this.cartItems.length
        },

        async changeQuantity(item, quantity) {
            const nextQuantity = Number(quantity)

            if (!item.id || item.updating) return

            if (nextQuantity <= 0) return

            if (item.virtualVariation) {
                this.updateStoredVariationLine(item, nextQuantity)
                await this.loadCart()
                return
            }

            const oldQuantity = item.quantity
            item.quantity = nextQuantity
            item.subtotal = Number(item.price || 0) * nextQuantity
            item.updating = true

            try {
                const value = await this.postApi('app/shopping/cart/DBedit', {
                    id: item.id,
                    quantity: nextQuantity,
                })

                if (!value || value.valid === false || value.error) {
                    item.quantity = oldQuantity
                    item.subtotal = Number(item.price || 0) * oldQuantity
                    return
                }

                await this.loadCart()
            } catch (error) {
                item.quantity = oldQuantity
                item.subtotal = Number(item.price || 0) * oldQuantity
            } finally {
                item.updating = false
            }
        },

        selectWallet() {
            this.paymentMethod = 'wallet'
            this.bankPanelOpen = false
        },

        toggleBankPanel() {
            this.paymentMethod = 'bank'
            this.bankPanelOpen = !this.bankPanelOpen
        },

        selectBank(bank) {
            this.paymentMethod = 'bank'
            this.selectedBank = bank
            this.bankPanelOpen = false
        },

        openReviewModal() {
            if (!this.canSubmitOrder) return
            this.reviewModalOpen = true
        },

        async submitOrder() {
            if (!this.canSubmitOrder || this.submittingOrder) return

            this.submittingOrder = true

            try {
                const payload = {
                    phone_number: this.selectedAddress.phone || '',
                    payment_method: this.paymentMethod === 'bank' ? this.selectedBank : 'wallet',
                    code: '',
                    quantity: '',
                    address_code: this.selectedAddressCode,
                    product: this.selectedItems.map((item) => ({
                        code: item.code,
                        quantity: item.quantity,
                        product_option1_code: item.product_option1_code || '',
                        product_option1_name: item.product_option1_name || '',
                        product_option2_code: item.product_option2_code || '',
                        product_option2_name: item.product_option2_name || '',
                    })),
                    ids: this.selectedItems.map((item) => item.originalId || item.id).filter(Boolean),
                }

                const value = await this.postApi('app/shopping/cart/DBorder', payload)

                if (!value || value.valid === false || value.error) {
                    this.showMessage('Gagal membuat pesanan', 'warning')
                    return
                }

                this.reviewModalOpen = false
                this.showMessage('Pesanan berjaya dihantar')
                window.dispatchEvent(new CustomEvent('shop-cart-refresh'))

                setTimeout(() => {
                    this.$router.push('/my_order')
                }, 700)
            } catch (error) {
                this.showMessage('Gagal membuat pesanan', 'warning')
            } finally {
                this.submittingOrder = false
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

        showMessage(message, type = 'success') {
            if (this.$message) {
                this.$message({
                    message,
                    type,
                    duration: 1300,
                })
            }
        },

        shortName(name = '', max = 40) {
            return name.length > max ? `${name.slice(0, max)}...` : name
        },

        priceText(value) {
            const number = Number(value || 0)
            if (Number.isNaN(number)) return '0.00'
            return number.toFixed(2)
        },
    },
}
</script>
