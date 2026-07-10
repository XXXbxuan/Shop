<template>
    <main class="shop-cart-page">
        <section class="shop-cart-page-head">
            <button type="button" class="shop-cart-back-fixed" @click="$router.push('/shop')">
                <i class="fa-solid fa-arrow-left"></i>
                Back
            </button>

            <div>
                <h1>Shopping Cart</h1>
            </div>
        </section>

        <section class="shop-cart-shell">
            <div class="shop-cart-main-card">
                <section class="shop-cart-table-head">
                    <label>
                        <input type="checkbox" v-model="selectAll" @change="toggleSelectAll">
                        <span>Produk</span>
                    </label>
                    <span>Unit Price</span>
                    <span>Quantity</span>
                    <span>Total</span>
                    <span>Action</span>
                </section>

                <section v-if="loadingCart" class="shop-cart-page-empty">
                    Loading cart...
                </section>

                <section v-else-if="!cartItems.length" class="shop-cart-page-empty">
                    Your shopping cart is empty.
                </section>

                <section v-else class="shop-cart-store-list">
                    <article
                        v-for="group in merchantGroups"
                        :key="group.key"
                        class="shop-cart-store-card"
                    >
                        <header>
                            <label>
                                <input
                                    type="checkbox"
                                    :checked="isMerchantSelected(group)"
                                    @change="toggleMerchant(group, $event.target.checked)"
                                >
                                <i class="fa-solid fa-store"></i>
                                <strong>{{ group.name }}</strong>
                            </label>


                        </header>

                        <div
                            v-for="item in group.items"
                            :key="item.id || item.code"
                            class="shop-cart-row"
                        >
                            <label class="shop-cart-product">
                                <input
                                    type="checkbox"
                                    :value="item.id"
                                    v-model="selectedCartIds"
                                    @change="syncSelectAll"
                                >

                                <img v-if="item.image" :src="item.image" :alt="item.name">
                                <i v-else class="fa-regular fa-image"></i>

                                <span>
                                    <strong>{{ item.name }}</strong>
                                    <button type="button" @click.prevent="openEditModal(item)">
                                        <small>{{ item.specification || 'Specification: -' }}</small>
                                        <i class="fa-solid fa-pen-to-square"></i>
                                    </button>
                                </span>
                            </label>

                            <strong class="shop-cart-price">RM{{ priceText(item.price) }}</strong>

                            <div class="shop-cart-stepper">
                                <button type="button" :disabled="item.updating" @click="changeQuantity(item, item.quantity - 1)">-</button>
                                <span>{{ item.quantity }}</span>
                                <button type="button" :disabled="item.updating" @click="changeQuantity(item, item.quantity + 1)">+</button>
                            </div>

                            <strong class="shop-cart-total">RM{{ priceText(item.subtotal) }}</strong>

                            <div class="shop-cart-actions">
                                <button type="button" :disabled="item.updating" aria-label="Delete item" @click="removeCartItem(item)">
                                    <i class="fa-regular fa-trash-can"></i>
                                </button>
                            </div>
                        </div>
                    </article>
                </section>
            </div>

            <aside class="shop-cart-summary">
                <h2>Summary</h2>

                <div>
                    <span>Items {{ selectedItems.length }}</span>
                    <strong>RM{{ priceText(productTotal) }}</strong>
                </div>

                <div>
                    <span>Shipping</span>
                    <strong v-if="freeShipping">
                        <del>RM{{ priceText(shippingFee) }}</del>
                        FREE
                    </strong>
                    <strong v-else>RM{{ priceText(shippingFee) }}</strong>
                </div>

                <small v-if="!freeShipping">
                    Add RM{{ priceText(freeShippingGap) }} more to get free shipping.
                </small>

                <button type="button" class="shop-cart-voucher">
                    <span>
                        <i class="fa-solid fa-ticket"></i>
                        Apply Voucher
                    </span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

                <div class="shop-cart-grand-total">
                    <span>Total Price</span>
                    <strong>RM{{ priceText(cartTotal) }}</strong>
                </div>

                <button type="button" class="shop-cart-checkout" :disabled="!selectedItems.length" @click="checkout">
                    Checkout
                </button>
            </aside>
        </section>

        <section class="shop-cart-mobile-bar">
            <div>
                <span>Total</span>
                <strong>RM{{ priceText(cartTotal) }}</strong>
            </div>

            <button type="button" :disabled="!selectedItems.length" @click="checkout">
                Checkout
            </button>
        </section>

        <div v-if="editModalOpen" class="shop-cart-edit-backdrop">
            <section class="shop-cart-edit-modal">
                <button type="button" class="shop-cart-edit-close" @click="editModalOpen = false">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <h2>Edit Variation</h2>
                <p>{{ editItem ? editItem.name : '' }}</p>

                <div v-if="editOptions.color.length" class="shop-cart-edit-row">
                    <span>Color</span>
                    <button
                        v-for="option in editOptions.color"
                        :key="option"
                        type="button"
                        :class="{ active: editForm.color === option }"
                        @click="editForm.color = option"
                    >
                        {{ option }}
                    </button>
                </div>

                <div v-if="editOptions.size.length" class="shop-cart-edit-row">
                    <span>Size</span>
                    <button
                        v-for="option in editOptions.size"
                        :key="option"
                        type="button"
                        :class="{ active: editForm.size === option }"
                        @click="editForm.size = option"
                    >
                        {{ option }}
                    </button>
                </div>

                <div v-if="editOptions.capacity.length" class="shop-cart-edit-row">
                    <span>Capacity</span>
                    <button
                        v-for="option in editOptions.capacity"
                        :key="option"
                        type="button"
                        :class="{ active: editForm.capacity === option }"
                        @click="editForm.capacity = option"
                    >
                        {{ option }}
                    </button>
                </div>

                <div class="shop-cart-edit-actions">
                    <button type="button" @click="editModalOpen = false">Cancel</button>
                    <button type="button" class="primary" @click="applyVariationEdit">Apply</button>
                </div>
            </section>
        </div>
    </main>
</template>

<script>
export default {
    name: 'ShopCart',

    data() {
        return {
            loadingCart: false,
            cartItems: [],
            selectedCartIds: [],
            selectAll: true,
            editModalOpen: false,
            editItem: null,
            editForm: {
                color: '',
                size: '',
                capacity: '',
            },
            editOptions: {
                color: [],
                size: [],
                capacity: [],
            },
            shippingFee: 6,
            freeShippingLimit: 30,
        }
    },

    computed: {
        currentLanguage() {
            return (this.$i18n && this.$i18n.locale) || 'ms'
        },

        merchantGroups() {
            const groups = {}

            this.cartItems.forEach((item) => {
                const key = item.merchantCode || item.merchantName || 'default'

                if (!groups[key]) {
                    groups[key] = {
                        key,
                        name: item.merchantName || 'Amazon',
                        items: [],
                    }
                }

                groups[key].items.push(item)
            })

            return Object.values(groups)
        },

        selectedItems() {
            return this.cartItems.filter((item) => this.selectedCartIds.includes(item.id))
        },

        productTotal() {
            return this.selectedItems.reduce((sum, item) => sum + Number(item.subtotal || 0), 0)
        },

        freeShipping() {
            return this.productTotal >= this.freeShippingLimit
        },

        freeShippingGap() {
            return Math.max(0, this.freeShippingLimit - this.productTotal)
        },

        cartTotal() {
            return this.productTotal + (this.freeShipping ? 0 : this.shippingFee)
        },
    },

    mounted() {
        this.loadCart()
    },

    methods: {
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
                this.selectedCartIds = this.cartItems.map((item) => item.id).filter(Boolean)
                this.selectAll = true
            } catch (error) {
                this.cartItems = []
                this.selectedCartIds = []
            } finally {
                this.loadingCart = false
            }
        },

        extractList(data = {}) {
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
            const merchant = item.merchant || item.shop || product.merchant || {}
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
                merchantCode: item.merchant_code || item.shop_code || merchant.code || product.shop_code || '',
                merchantName: item.merchant_name || item.shop_name || merchant.shop_name || merchant.name || product.shop_name || 'Amazon',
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

        toggleSelectAll() {
            this.selectedCartIds = this.selectAll
                ? this.cartItems.map((item) => item.id).filter(Boolean)
                : []
        },

        syncSelectAll() {
            this.selectAll = this.cartItems.length > 0 && this.selectedCartIds.length === this.cartItems.length
        },

        isMerchantSelected(group) {
            return group.items.every((item) => this.selectedCartIds.includes(item.id))
        },

        toggleMerchant(group, checked) {
            const ids = group.items.map((item) => item.id).filter(Boolean)
            const current = new Set(this.selectedCartIds)

            ids.forEach((id) => {
                if (checked) current.add(id)
                else current.delete(id)
            })

            this.selectedCartIds = [...current]
            this.syncSelectAll()
        },

        async changeQuantity(item, quantity) {
            const nextQuantity = Number(quantity)

            if (!item.id || item.updating) return

            if (nextQuantity <= 0) {
                await this.removeCartItem(item)
                return
            }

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
                window.dispatchEvent(new CustomEvent('shop-cart-refresh'))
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
                window.dispatchEvent(new CustomEvent('shop-cart-refresh'))
                return
            }

            item.updating = true

            try {
                const value = await this.postApi('app/shopping/cart/DBdelete', {
                    id: item.id,
                    quantity: item.quantity,
                })

                if (!value || value.valid === false || value.error) {
                    item.updating = false
                    return
                }

                await this.loadCart()
                window.dispatchEvent(new CustomEvent('shop-cart-refresh'))
            } catch (error) {
                item.updating = false
            }
        },

        openEditModal(item) {
            this.editItem = item
            this.editForm = this.parseSpecification(item)
            this.editOptions = {
                color: this.editForm.color || /color/i.test(item.specification || '') ? ['Black', 'White'] : [],
                size: this.editForm.size || /size/i.test(item.specification || '') ? ['S', 'M', 'L'] : [],
                capacity: this.editForm.capacity || /capacity/i.test(item.specification || '') ? ['750ml', '1L', '1.5L'] : [],
            }

            if (!this.editOptions.color.length && !this.editOptions.size.length && !this.editOptions.capacity.length) {
                this.editOptions.size = ['S', 'M', 'L']
            }

            this.editModalOpen = true
        },

        parseSpecification(item = {}) {
            const text = item.specification || ''
            const read = (label) => {
                const match = text.match(new RegExp(`${label}:\\s*([^/]+)`, 'i'))
                return match ? match[1].trim() : ''
            }

            return {
                color: item.product_option1_name && /black|white/i.test(item.product_option1_name)
                    ? item.product_option1_name
                    : read('Color'),
                size: read('Size'),
                capacity: read('Capacity') || item.product_option2_name,
            }
        },

        applyVariationEdit() {
            if (!this.editItem) return

            const item = this.editItem
            const nextPrice = this.editedVariationPrice(item)
            const details = [
                this.editForm.color ? `Color: ${this.editForm.color}` : '',
                this.editForm.size ? `Size: ${this.editForm.size}` : '',
                this.editForm.capacity ? `Capacity: ${this.editForm.capacity}` : '',
            ].filter(Boolean)

            item.specification = details.join(' / ') || item.specification
            item.product_option1_name = this.editForm.color || item.product_option1_name
            item.product_option2_name = this.editForm.size || this.editForm.capacity || item.product_option2_name
            item.price = nextPrice
            item.subtotal = Number(item.price || 0) * Number(item.quantity || 1)

            if (item.virtualVariation) {
                this.updateStoredVariationLineMeta(item)
            }

            this.editModalOpen = false
        },

        editedVariationPrice(item = {}) {
            const current = this.parseSpecification(item)
            const currentDelta = this.variationPriceDelta(current)
            const nextDelta = this.variationPriceDelta(this.editForm)
            const basePrice = Number(item.price || 0) - currentDelta

            return Number((basePrice + nextDelta).toFixed(2))
        },

        variationPriceDelta(option = {}) {
            if (option.capacity === '1L') return 5
            if (option.capacity === '1.5L') return 10
            if (option.size === 'L') return 3
            return 0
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

        updateStoredVariationLineMeta(item = {}) {
            const lines = this.getStoredVariationLines()
            const line = lines[item.variationLineKey]

            if (!line) return

            line.specification = item.specification
            line.option1 = item.product_option1_name
            line.option2 = item.product_option2_name
            line.price = item.price
            line.subtotal = Number(item.price || 0) * Number(item.quantity || 1)
            this.saveStoredVariationLines(lines)
        },

        deleteStoredVariationLine(item = {}) {
            const lines = this.getStoredVariationLines()
            delete lines[item.variationLineKey]
            this.saveStoredVariationLines(lines)
        },

        checkout() {
            if (!this.selectedItems.length) return

            sessionStorage.setItem('shop_checkout_selected_ids', JSON.stringify(this.selectedCartIds))
            sessionStorage.setItem('shop_checkout_summary', JSON.stringify({
                productTotal: this.productTotal,
                shippingFee: this.freeShipping ? 0 : this.shippingFee,
                total: this.cartTotal,
            }))

            this.$router.push('/shop/cart/order')
        },

        priceText(value) {
            const number = Number(value || 0)
            if (Number.isNaN(number)) return '0.00'
            return number.toFixed(2)
        },
    },
}
</script>
