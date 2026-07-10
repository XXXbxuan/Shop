<template>
    <article class="shop-product-card" @click="openProductDetail">
        <div class="shop-product-visual">
            <ImagePlaceholder
                :label="productName"
                :src="productImage"
                fit="contain"
            />

            <button
                type="button"
                class="shop-favourite"
                :class="{ active: liked }"
                :aria-label="liked ? 'Buang daripada kegemaran' : 'Tambah ke kegemaran'"
                @click.stop="toggleFavorite"
            >
                <i :class="liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'" aria-hidden="true"></i>
            </button>
        </div>

        <div class="shop-product-info">
            <h3>{{ productName }}</h3>

            <div class="shop-price-row">
                <strong>${{ productPrice }}</strong>

                <button type="button" aria-label="Buka butiran produk" @click.stop="openProductDetail">
                    <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
                </button>
            </div>
        </div>
    </article>
</template>

<script>
import ImagePlaceholder from './ImagePlaceholder.vue'
import {
    getFavoriteRecords,
    submitProductFavorite,
} from '@/api/shop.js'

let favoriteCodeSet = null
let favoriteCodePromise = null
let favoriteEventBound = false

function updateFavoriteCodeCache(code, isFavorite) {
    if (!code) return

    if (!favoriteCodeSet) {
        favoriteCodeSet = new Set()
    }

    if (isFavorite) {
        favoriteCodeSet.add(String(code))
    } else {
        favoriteCodeSet.delete(String(code))
    }
}

function bindFavoriteUpdateEvent() {
    if (favoriteEventBound || typeof window === 'undefined') return

    favoriteEventBound = true
    window.addEventListener('shop-favorite-updated', (event) => {
        const detail = (event && event.detail) || {}
        updateFavoriteCodeCache(detail.code, detail.favorite)
    })
}

function findArray(source, depth = 0) {
    if (!source || depth > 5) return []

    if (Array.isArray(source)) {
        return source
    }

    if (typeof source !== 'object') return []

    for (const value of Object.values(source)) {
        const list = findArray(value, depth + 1)

        if (list.length) return list
    }

    return []
}

function extractFavoriteList(data = {}) {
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

    return findArray(data)
}

function favoriteItemCodes(item = {}) {
    return [
        item.code,
        item.product_code,
        item.commodity_code,
        item.goods_code,
        (item.product && item.product.code),
        (item.product && item.product.product_code),
        (item.detail && item.detail.code),
        (item.detail && item.detail.product_code),
    ].filter(Boolean).map(String)
}

function buildFavoriteCodeSet(list = []) {
    const set = new Set()

    list.forEach((item) => {
        favoriteItemCodes(item).forEach((code) => set.add(code))
    })

    return set
}

function loadFavoriteCodeSet(language = 'ms') {
    bindFavoriteUpdateEvent()

    if (favoriteCodeSet) {
        return Promise.resolve(favoriteCodeSet)
    }

    if (!favoriteCodePromise) {
        favoriteCodePromise = getFavoriteRecords({ action: '' }, language)
            .then((value) => {
                if (!value || !value.valid || value.error) {
                    favoriteCodeSet = new Set()
                    return favoriteCodeSet
                }

                favoriteCodeSet = buildFavoriteCodeSet(extractFavoriteList(value.data))
                return favoriteCodeSet
            })
            .catch(() => {
                favoriteCodeSet = new Set()
                return favoriteCodeSet
            })
    }

    return favoriteCodePromise
}

export default {
    name: 'ShopProductCard',

    components: {
        ImagePlaceholder,
    },

    props: {
        product: {
            type: Object,
            required: true,
        },
    },

    data() {
        return {
            liked: false,
            isTogglingFavorite: false,
        }
    },

    computed: {
        productName() {
            return this.product.name
                || this.product.product_name
                || this.product.title
                || this.product.productTitle
                || 'Produk'
        },

        productImage() {
            return this.findImage(this.product)
        },

        productPrice() {
            return this.product.selling_price
                || this.product.price
                || this.product.sale_price
                || this.product.product_price
                || '0.00'
        },

        productCode() {
            return this.product.code
                || this.product.product_code
                || this.product.id
                || this.product.product_id
                || ''
        },

        currentLanguage() {
            return (this.$i18n && this.$i18n.locale) || 'ms'
        },
    },

    watch: {
        product: {
            immediate: true,
            deep: true,
            handler() {
                if (this.isTogglingFavorite) return

                this.syncLikedFromProduct()
                this.syncFavoriteStatus()
            },
        },
    },

    methods: {
        syncLikedFromProduct() {
            this.liked = Boolean(
                this.product.is_favorite
                || this.product.favorite
                || this.product.liked
            )
        },

        async syncFavoriteStatus() {
            if (!this.productCode) return

            const set = await loadFavoriteCodeSet(this.currentLanguage)
            if (this.isTogglingFavorite) return

            const isFavorite = set.has(String(this.productCode))

            this.liked = isFavorite
            this.product.is_favorite = isFavorite
            this.product.favorite = isFavorite
            this.product.liked = isFavorite
        },

        async toggleFavorite() {
            if (!this.requireLogin()) return

            if (!this.productCode) return

            const oldValue = this.liked
            const nextValue = !oldValue

            this.isTogglingFavorite = true
            this.liked = nextValue
            this.product.is_favorite = nextValue
            this.product.favorite = nextValue
            this.product.liked = nextValue

            try {
                const result = await submitProductFavorite({
                    code: this.productCode,
                }, this.currentLanguage)

                if (!result || result.valid === false || result.error) {
                    this.liked = oldValue
                    this.product.is_favorite = oldValue
                    this.product.favorite = oldValue
                    this.product.liked = oldValue

                    if (this.$message) {
                        this.$message({
                            message: 'Sila log masuk dahulu atau cuba lagi',
                            type: 'warning',
                            duration: 1200,
                        })
                    }
                    return
                }

                if (!favoriteCodeSet) {
                    favoriteCodeSet = new Set()
                }

                if (nextValue) {
                    updateFavoriteCodeCache(this.productCode, true)
                } else {
                    updateFavoriteCodeCache(this.productCode, false)
                }

                window.dispatchEvent(new CustomEvent('shop-favorite-updated', {
                    detail: {
                        code: this.productCode,
                        favorite: nextValue,
                    },
                }))

                if (this.$message) {
                    this.$message({
                        message: nextValue ? 'Produk telah dikoleksi' : 'Produk dikeluarkan daripada koleksi',
                        type: 'success',
                        duration: 1200,
                    })
                }
            } catch (error) {
                this.liked = oldValue
                this.product.is_favorite = oldValue
                this.product.favorite = oldValue
                this.product.liked = oldValue

                if (this.$message) {
                    this.$message({
                        message: 'Gagal menyimpan koleksi',
                        type: 'warning',
                        duration: 1200,
                    })
                }
            } finally {
                this.isTogglingFavorite = false
            }
        },

        getFullImageUrl(url) {
            if (!url || typeof url !== 'string') {
                return ''
            }

            if (url.startsWith('http')) {
                return url
            }

            if (url.startsWith('/')) {
                return `https://gallery.shopdemoai.xyz${url}`
            }

            return `https://gallery.shopdemoai.xyz/${url}`
        },

        isImageString(value) {
            if (!value || typeof value !== 'string') {
                return false
            }

            const imagePattern = /\.(jpg|jpeg|png|webp|gif|svg)(\?|$)/i

            return value.includes('gallery.shopdemoai.xyz')
                || value.includes('/images/')
                || value.includes('/merchant/')
                || imagePattern.test(value)
        },

        findImage(source, depth = 0) {
            if (!source || depth > 5) {
                return ''
            }

            if (typeof source === 'string') {
                const value = source.trim()

                if ((value.startsWith('[') || value.startsWith('{')) && value.includes('.')) {
                    try {
                        const image = this.findImage(JSON.parse(value), depth + 1)

                        if (image) {
                            return image
                        }
                    } catch (error) {}
                }

                return this.isImageString(value) ? this.getFullImageUrl(value) : ''
            }

            if (Array.isArray(source)) {
                for (const item of source) {
                    const image = this.findImage(item, depth + 1)

                    if (image) {
                        return image
                    }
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
                    'product_img_url',
                    'product_image_url',
                    'image_url',
                    'cover_image',
                    'cover_img',
                    'cover_img_url',
                    'cover_url',
                    'main_img',
                    'main_img_url',
                    'thumbnail',
                    'thumbnail_url',
                    'thumb_img_url',
                    'photo_url',
                    'pic_url',
                    'file_url',
                    'logo_img_url',
                    'banner_img_url',
                    'show_img_url',
                    'image',
                    'imageUrl',
                    'src',
                    'url',
                    'path',
                ]

                for (const key of imageKeys) {
                    const image = this.findImage(source[key], depth + 1)

                    if (image) {
                        return image
                    }
                }

                for (const key in source) {
                    const image = this.findImage(source[key], depth + 1)

                    if (image) {
                        return image
                    }
                }
            }

            return ''
        },

        openProductDetail() {
            if (!this.productCode) return

            this.$router.push({
                name: 'ShopProductDetail',
                params: {
                    code: this.productCode,
                },
            })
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
